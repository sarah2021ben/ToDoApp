export const state = () =>({
 tasks: []
})
export const mutations = {
  SET_TASKS(state, tasks) {
    state.tasks = tasks
  },
 ADD_TASK(state, task){
  state.tasks = [...state.tasks, {content:task, done: false}];
  if (process.client) {
      localStorage.setItem('tasks', JSON.stringify(state.tasks))
    }

 },
 REMOVE_TASK(state, task){
  state.tasks = state.tasks.filter(t => t !== task);
   if (process.client) {
      localStorage.setItem('tasks', JSON.stringify(state.tasks))
    }
 },
 TOGGLE_TASK(state, task){
  task.done = !task.done;
  if (process.client) {
      localStorage.setItem('tasks', JSON.stringify(state.tasks))
    }
 }
}
export const actions = {
  loadTasks({ commit }) {
    if (process.client) {
      const tasks = JSON.parse(localStorage.getItem('tasks') || '[]')
      commit('SET_TASKS', tasks)
    }
  }
}