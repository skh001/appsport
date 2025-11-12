import { useState, useEffect } from 'react';
import { Check, ChevronDown, ChevronUp, Trophy, Bolt } from 'lucide-react';
// Les imports pour supabase et les types sont conservés
import { supabase } from '../lib/supabase';
// import { WorkoutExercise, ExerciseCompletion } from '../types'; // Maintenez cet import dans votre environnement

// Définitions de type pour référence (si non importées)
/** @typedef {any} WorkoutExercise */
/** @typedef {any} ExerciseCompletion */


export default function WorkoutProgram() {
  const [exercises, setExercises] = useState([]);
  const [completions, setCompletions] = useState([]);
  const [expandedDays, setExpandedDays] = useState(new Set([1]));
  const [loading, setLoading] = useState(true);

  // LOGIQUE DE DATE CONSERVÉE
  const today = new Date().toISOString().split('T')[0];

  // LOGIQUE DE CHARGEMENT DES DONNÉES CONSERVÉE (utilise supabase)
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [exercisesRes, completionsRes] = await Promise.all([
        supabase
          .from('workout_exercises')
          .select('*')
          .order('day_number', { ascending: true })
          .order('order_index', { ascending: true }),
        supabase
          .from('exercise_completions')
          .select('*')
          .eq('completed_date', today),
      ]);

      if (exercisesRes.data) setExercises(exercisesRes.data);
      if (completionsRes.data) setCompletions(completionsRes.data);
    } catch (error) {
      console.error('Erreur lors du chargement des données d’entraînement:', error);
    } finally {
      setLoading(false);
    }
  };

  // LOGIQUE DE COLLAPSIBLE (toggleDay) CONSERVÉE
  const toggleDay = (dayNumber) => {
    const newExpanded = new Set(expandedDays);
    if (newExpanded.has(dayNumber)) {
      newExpanded.delete(dayNumber);
    } else {
      newExpanded.add(dayNumber);
    }
    setExpandedDays(newExpanded);
  };

  // LOGIQUE DE VÉRIFICATION DE LA COMPLÉTION CONSERVÉE
  const isCompleted = (exerciseId) => {
    return completions.some((c) => c.exercise_id === exerciseId);
  };

  // LOGIQUE DE MISE À JOUR DE LA BASE DE DONNÉES CONSERVÉE (utilise supabase)
  const toggleCompletion = async (exerciseId) => {
    const completion = completions.find((c) => c.exercise_id === exerciseId);

    if (completion) {
      // Suppression
      await supabase.from('exercise_completions').delete().eq('id', completion.id);
      setCompletions(completions.filter((c) => c.id !== completion.id));
    } else {
      // Insertion
      const { data } = await supabase
        .from('exercise_completions')
        .insert({
          exercise_id: exerciseId,
          completed_date: today,
        })
        .select()
        .single();

      if (data) {
        setCompletions([...completions, data]);
      }
    }
  };

  // LOGIQUE DE GROUPEMENT DES EXERCICES CONSERVÉE
  const groupedExercises = exercises.reduce((acc, exercise) => {
    if (!acc[exercise.day_number]) {
      acc[exercise.day_number] = {
        day_name: exercise.day_name,
        exercises: [],
      };
    }
    acc[exercise.day_number].exercises.push(exercise);
    return acc;
  }, {});

  // ÉCRAN DE CHARGEMENT MIS À JOUR
  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen pb-20">
        <div className="text-center">
          <div className="animate-spin rounded-full h-14 w-14 border-b-4 border-yellow-500 border-opacity-75 mx-auto mb-4"></div>
          <p className="text-lg font-semibold text-gray-700">Chargement de ta dose de motivation...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-24 px-4 pt-6 max-w-4xl mx-auto font-sans bg-gray-50 min-h-screen">
      <div className="text-center mb-8 pt-4">
        <Bolt className="text-yellow-500 w-8 h-8 mx-auto mb-2" />
        <h1 className="text-3xl font-extrabold text-gray-900 mb-2 tracking-tight">Tamazzuɣt</h1>
        <p className="text-md text-gray-500 font-medium">Coche tes exploits à chaque fin d'exercice !</p>
      </div>

      {Object.entries(groupedExercises).map(([dayNum, dayData]) => {
        const dayNumber = parseInt(dayNum);
        const isExpanded = expandedDays.has(dayNumber);
        const dayExercises = dayData.exercises;
        const completedCount = dayExercises.filter((ex) => isCompleted(ex.id)).length;
        const isDayCompleted = completedCount === dayExercises.length;

        return (
          <div key={dayNumber} className="mb-6">
            {/* BOUTON D'OUVERTURE DU JOUR */}
            <button
              onClick={() => toggleDay(dayNumber)}
              className={`w-full text-white rounded-xl p-5 flex items-center justify-between shadow-lg transition-all transform hover:scale-[1.01] ${
                isDayCompleted
                  ? 'bg-gradient-to-r from-green-500 to-teal-600'
                  : 'bg-gradient-to-r from-indigo-600 to-purple-600'
              }`}
            >
              <div className="text-left">
                <h2 className="text-2xl font-black">JOUR {dayNumber}</h2>
                <p className="text-sm opacity-90">{dayData.day_name}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className={`text-sm font-extrabold px-3 py-1 rounded-full ${isDayCompleted ? 'bg-white text-green-600' : 'bg-yellow-400 text-gray-900'}`}>
                  {completedCount}/{dayExercises.length}
                </span>
                {isExpanded ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
              </div>
            </button>

            {isExpanded && (
              <div className="mt-4 space-y-4">
                {/* Message de complétion de la journée (Nouveau) */}
                {isDayCompleted && (
                  <div className="flex items-center justify-center bg-yellow-100 text-yellow-800 p-4 rounded-xl font-bold border-4 border-yellow-300 shadow-xl transition-all animate-pulse">
                    <Trophy size={24} className="mr-3" />
                    CHAMPIONNE ! TOUT EST COCHÉ ! 🎉
                  </div>
                )}

                {dayExercises.map((exercise) => {
                  const completed = isCompleted(exercise.id);

                  return (
                    <div
                      key={exercise.id}
                      className={`bg-white rounded-xl shadow-xl p-5 border-4 transition-all duration-300 ${
                        completed
                          ? 'border-green-400 bg-green-50/80'
                          : 'border-gray-200 hover:shadow-2xl'
                      }`}
                    >
                      <div className="flex gap-4 items-center">
                        {/* Bouton de Complétion */}
                        <button
                          onClick={() => toggleCompletion(exercise.id)}
                          aria-label={completed ? "Marquer comme non fait" : "Marquer comme fait"}
                          className={`flex-shrink-0 w-16 h-16 rounded-full border-4 flex items-center justify-center transition-all shadow-md ${
                            completed
                              ? 'bg-green-500 border-green-500 hover:bg-green-600'
                              : 'bg-white border-indigo-400 hover:border-indigo-600'
                          }`}
                        >
                          {completed && <Check className="text-white" size={36} />}
                        </button>

                        <div className="flex-1 min-w-0">
                          <h3 className="font-extrabold text-xl text-gray-900 truncate">
                            {exercise.exercise_name}
                          </h3>
                          <p className={`text-sm font-semibold mb-1 flex items-center ${completed ? 'text-green-600' : 'text-purple-600'}`}>
                            {exercise.muscle_group}
                            {/* Statut Individuel (Nouveau) */}
                            {completed && (
                              <span className="ml-3 text-xs font-black text-green-800 bg-green-300 px-2 py-0.5 rounded-full uppercase shadow-sm">
                                FAIT
                              </span>
                            )}
                          </p>
                          <p className="text-xs text-gray-500 mb-2">
                            Machine: <span className="font-medium">{exercise.machine_name}</span>
                          </p>
                          
                          <div className="flex flex-wrap gap-2 text-sm">
                            <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full font-bold">
                              {exercise.sets} séries
                            </span>
                            <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full font-bold">
                              {exercise.reps} reps
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* GIF/Vidéo du Coach */}
                      {exercise.gif_url && (
                        <div className="mt-4 rounded-lg overflow-hidden bg-gray-100 border-2 border-gray-300 shadow-inner">
                          {/* Assurez-vous que l'URL est bien une image ou un GIF */}
                          <img
                            src={exercise.gif_url}
                            alt={`Démonstration de ${exercise.exercise_name}`}
                            className="w-full h-48 object-cover"
                            onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/400x192/8b5cf6/ffffff?text=GIF+Manquant"; }}
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}

      {Object.keys(groupedExercises).length === 0 && (
        <div className="text-center py-12 bg-white rounded-xl shadow-lg border-2 border-dashed border-gray-300 mt-8">
          <p className="text-gray-500 text-lg font-medium">
            (Erreur DB) Aucun exercice trouvé. Les muscles attendent le programme !
          </p>
        </div>
      )}
    </div>
  );
}