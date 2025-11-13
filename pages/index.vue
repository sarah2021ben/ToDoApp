<template>
  <main>
    <h1>Task Board</h1>
    <p>Create a list of tasks</p>
    <div class="create-new">
      <input 
      type="text"
      placeholder="Add a new task"
      v-model="newTask"
      @keypress.enter="addTask"
      />
      <button @click="addTask">Add</button>
    </div>
    <div class="tasks">
      <!-- component -->
       <Task
       v-for="(task, index) in $store.state.tasks"
       :key="index"
       :task="task"
       />
    </div>
  </main>
</template>

<script>
import Task from '~/components/Task.vue';
export default {
  components:{
    Task
  },
  data(){
    return{
      newTask: ''

    }
  },
   mounted() {
    // Load tasks from localStorage on client
    this.$store.dispatch('loadTasks')
  },
  methods:{
    addTask(){
      if(this.newTask){
        this.$store.commit('ADD_TASK', this.newTask);
        this.newTask = '';
      }
    }
  }
}
</script>


