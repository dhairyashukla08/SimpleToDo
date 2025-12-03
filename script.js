let todo = ["todo1", "todo2", "todo3"];
let progress = ["progress1", "progress2", "progress3"];
let done = ["done1", "done2", "done3"];

let todocol = document.getElementById("todo");
let progresscol = document.getElementById("progress");
let donecol = document.getElementById("done");


function renderTodo(){
     todocol.innerHTML="<h1>TO DO</h1>";
todo.forEach((item,index) => {
  todocol.innerHTML +=
   `
     <div class="task">
           <p> ${item} </p>
           <button onClick=shiftToRight(todo,${index})>&rarr;</button>
        </div>
    `;
});
}

function renderProgress(){
    progresscol.innerHTML="<h1>PROGRESS</h1>";
progress.forEach((item,index) => {
  progresscol.innerHTML += 
  `
        <div class="task">
           <p> ${item} </p>
           <button onClick=shiftToLeft(progress,${index})>&larr;</button>
           <button onClick=shiftToRight(progress,${index})>&rarr;</button>
        </div>

    `;
});
}

function renderDone(){
    donecol.innerHTML='<h1>DONE</h1>';
done.forEach((item,index) => {
  donecol.innerHTML += `
        <div class="task">
           <p> ${item} </p>
           <button onClick=shiftToLeft(done,${index})>&larr;</button>
        </div>

    `;
});
}




function shiftToRight(colName,index){
if(colName===todo)
{
    let itemToBePushed=todo[index];
   todo= todo.filter((item,i)=>i!==index);
   console.log(" array after removal",todo,itemToBePushed);
   renderTodo();

   progress.push(itemToBePushed);
   renderProgress();
}
else if(colName===progress)
{
    let itemToBePushed=progress[index];
   progress= progress.filter((item,i)=>i!==index);
   console.log(" array after removal",progress,itemToBePushed);
   renderProgress();

   done.push(itemToBePushed);
   renderDone();
}
}

function shiftToLeft(colName,index){
if(colName===done)
{
    let itemToBePushed=done[index];
   done= done.filter((item,i)=>i!==index);
   console.log(" array after removal",todo,itemToBePushed);
   renderDone();

   progress.push(itemToBePushed);
   renderProgress();
}
else if(colName===progress)
{
    let itemToBePushed=progress[index];
   progress= progress.filter((item,i)=>i!==index);
   console.log(" array after removal",progress,itemToBePushed);
   renderProgress();

   todo.push(itemToBePushed);
   renderTodo();
}
}


renderTodo();
renderProgress();
renderDone();