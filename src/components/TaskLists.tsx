import { useState, useEffect } from 'react';
import { ListTodo, Plus, Trash2, Check } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { Task } from '../types';

export default function TaskLists() {
  const [workoutTasks, setWorkoutTasks] = useState<Task[]>([]);
  const [dailyTasks, setDailyTasks] = useState<Task[]>([]);
  const [newWorkoutTask, setNewWorkoutTask] = useState('');
  const [newDailyTask, setNewDailyTask] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      const [workoutRes, dailyRes] = await Promise.all([
        supabase
          .from('workout_tasks')
          .select('*')
          .order('order_index', { ascending: true }),
        supabase
          .from('daily_tasks')
          .select('*')
          .order('order_index', { ascending: true }),
      ]);

      if (workoutRes.data) setWorkoutTasks(workoutRes.data);
      if (dailyRes.data) setDailyTasks(dailyRes.data);
    } catch (error) {
      console.error('Error loading tasks:', error);
    } finally {
      setLoading(false);
    }
  };

  const addTask = async (type: 'workout' | 'daily', taskText: string) => {
    if (!taskText.trim()) return;

    const table = type === 'workout' ? 'workout_tasks' : 'daily_tasks';
    const tasks = type === 'workout' ? workoutTasks : dailyTasks;
    const setTasks = type === 'workout' ? setWorkoutTasks : setDailyTasks;
    const setNewTask = type === 'workout' ? setNewWorkoutTask : setNewDailyTask;

    try {
      const { data } = await supabase
        .from(table)
        .insert({
          task: taskText.trim(),
          order_index: tasks.length,
        })
        .select()
        .single();

      if (data) {
        setTasks([...tasks, data]);
        setNewTask('');
      }
    } catch (error) {
      console.error('Error adding task:', error);
    }
  };

  const toggleTask = async (type: 'workout' | 'daily', id: string, isCompleted: boolean) => {
    const table = type === 'workout' ? 'workout_tasks' : 'daily_tasks';
    const tasks = type === 'workout' ? workoutTasks : dailyTasks;
    const setTasks = type === 'workout' ? setWorkoutTasks : setDailyTasks;

    try {
      await supabase
        .from(table)
        .update({
          is_completed: !isCompleted,
          completed_at: !isCompleted ? new Date().toISOString() : null,
        })
        .eq('id', id);

      setTasks(
        tasks.map((task) =>
          task.id === id
            ? {
                ...task,
                is_completed: !isCompleted,
                completed_at: !isCompleted ? new Date().toISOString() : null,
              }
            : task
        )
      );
    } catch (error) {
      console.error('Error toggling task:', error);
    }
  };

  const deleteTask = async (type: 'workout' | 'daily', id: string) => {
    const table = type === 'workout' ? 'workout_tasks' : 'daily_tasks';
    const tasks = type === 'workout' ? workoutTasks : dailyTasks;
    const setTasks = type === 'workout' ? setWorkoutTasks : setDailyTasks;

    try {
      await supabase.from(table).delete().eq('id', id);
      setTasks(tasks.filter((task) => task.id !== id));
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  const TaskList = ({
    title,
    tasks,
    newTask,
    setNewTask,
    onAdd,
    onToggle,
    onDelete,
    color,
  }: {
    title: string;
    tasks: Task[];
    newTask: string;
    setNewTask: (val: string) => void;
    onAdd: () => void;
    onToggle: (id: string, isCompleted: boolean) => void;
    onDelete: (id: string) => void;
    color: string;
  }) => {
    const completedCount = tasks.filter((t) => t.is_completed).length;

    return (
      <div className={`bg-white rounded-xl shadow-lg p-6 border-t-4 ${color}`}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-800">{title}</h2>
          <span className="bg-gray-100 px-3 py-1 rounded-full text-sm font-medium text-gray-600">
            {completedCount}/{tasks.length}
          </span>
        </div>

        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && onAdd()}
            placeholder="Add a new task..."
            className="flex-1 border-2 border-gray-300 rounded-lg px-4 py-2 focus:border-blue-500 focus:outline-none"
          />
          <button
            onClick={onAdd}
            className="bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-lg transition-colors"
          >
            <Plus size={24} />
          </button>
        </div>

        <div className="space-y-2">
          {tasks.map((task) => (
            <div
              key={task.id}
              className={`flex items-center gap-3 p-3 rounded-lg border-2 transition-all ${
                task.is_completed
                  ? 'bg-green-50 border-green-300'
                  : 'bg-gray-50 border-gray-200 hover:border-blue-300'
              }`}
            >
              <button
                onClick={() => onToggle(task.id, task.is_completed)}
                className={`flex-shrink-0 w-6 h-6 rounded border-2 flex items-center justify-center transition-all ${
                  task.is_completed
                    ? 'bg-green-500 border-green-500'
                    : 'border-gray-400 hover:border-blue-500'
                }`}
              >
                {task.is_completed && <Check className="text-white" size={16} />}
              </button>

              <span
                className={`flex-1 ${
                  task.is_completed
                    ? 'line-through text-gray-500'
                    : 'text-gray-800'
                }`}
              >
                {task.task}
              </span>

              <button
                onClick={() => onDelete(task.id)}
                className="text-red-500 hover:text-red-700 p-1 transition-colors"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        </div>

        {tasks.length === 0 && (
          <div className="text-center py-8 text-gray-400">
            <ListTodo size={48} className="mx-auto mb-2 opacity-50" />
            <p>No tasks yet. Add your first one above!</p>
          </div>
        )}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen pb-20">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading tasks...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 pb-24 px-4 pt-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mb-4">
            <ListTodo className="text-white" size={32} />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Your Task Lists</h1>
          <p className="text-gray-600">Stay organized and crush your goals!</p>
        </div>

        <div className="space-y-6">
          <TaskList
            title="Fitness Goals & Exercises"
            tasks={workoutTasks}
            newTask={newWorkoutTask}
            setNewTask={setNewWorkoutTask}
            onAdd={() => addTask('workout', newWorkoutTask)}
            onToggle={(id, isCompleted) => toggleTask('workout', id, isCompleted)}
            onDelete={(id) => deleteTask('workout', id)}
            color="border-orange-500"
          />

          <TaskList
            title="Daily Tasks"
            tasks={dailyTasks}
            newTask={newDailyTask}
            setNewTask={setNewDailyTask}
            onAdd={() => addTask('daily', newDailyTask)}
            onToggle={(id, isCompleted) => toggleTask('daily', id, isCompleted)}
            onDelete={(id) => deleteTask('daily', id)}
            color="border-green-500"
          />
        </div>
      </div>
    </div>
  );
}
