

const boton = document.querySelector("#btnAñadir");
const input = document.querySelector("#input");
const add = document.querySelector("#addTask");

//escuchador de eventos
boton.addEventListener("click", ()=> {
    if(input.value.trim() !== ""){

        const tasks = obtenerTarea();

        tasks.push({
            text: input.value,
            completed: false
        });

        guardarTarea(tasks);
        renderTask();

        input.value = "";
    }
});
       

        


    

        
//funcion para guardar datos

function guardarTarea(task) {
    localStorage.setItem("task", JSON.stringify(task));
}
       
//funcion para obtener la tarea

function obtenerTarea() {
    return JSON.parse(localStorage.getItem("task")) || [];

    
    
}
       
//render task
function renderTask() {
    add.innerHTML =""; //limpia los datos al cargar
    const task = obtenerTarea();

    task.forEach((task, index) =>{

    


     const elemento = document.createElement("li");
        elemento.classList.add('task');
        if(task.completed){
            elemento.classList.add("completada");
        }

        elemento.dataset.index = index;

        const text = document.createElement("div");
        text.classList.add('task-item');
        text.textContent = task.text;

        const actions = document.createElement("div");
        actions.classList.add('actions');

        const check = document.createElement("span");
        check.classList.add('fa', 'fa-check');

        const trash = document.createElement("span");
        trash.classList.add('fa', 'fa-trash');

        //meter iconos dentro del div

        
        actions.appendChild(check);
        actions.appendChild(trash);

        
        elemento.appendChild(text);
        elemento.appendChild(actions);
        add.appendChild(elemento);
        
    });
    
}

//Event delegation

add.addEventListener("click", (e)=>{

      const li = e.target.closest(".task");
       if(!li) return;

       const index = li.dataset.index;
        const tasks = obtenerTarea();


        
        
      if(e.target.classList.contains("fa-check")){
      tasks[index].completed = !tasks[index].completed;
              guardarTarea(tasks);
              renderTask();




    }

    // eliminar
    if(e.target.classList.contains("fa-trash")){
        li.classList.add("removing");
       

        setTimeout(()=>{

            const tasks = obtenerTarea();
             tasks.splice(index, 1);
              guardarTarea(tasks);
              renderTask();


        },300);
    }

    
     
});



//efecto maquina



const textoDemo = "Escribe una tarea...";
let indexTexto = 0;
let escribiendo = true;

function efectoMaquina(){
    if(!escribiendo) return;

    input.setAttribute(
        "placeholder",
        textoDemo.slice(0, indexTexto)
    );

    indexTexto++;

    if(indexTexto >= textoDemo.length){
        setTimeout(() => {
            indexTexto = 0; // reinicia
        }, 1500); // pausa al terminar
    }

    setTimeout(efectoMaquina, 80);
}

// iniciar efecto
efectoMaquina();


//detener
input.addEventListener("input", () => {
    if(input.value.length > 0){
        escribiendo = false;
        input.setAttribute("placeholder", "");
    } else {
        escribiendo = true;
        efectoMaquina();
    }
});

renderTask();


   


    



        


