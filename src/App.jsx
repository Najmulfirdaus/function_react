import React from 'react'

// const App=()=>{
//   function btnclicked(){
//     console.log("clicked")
//   }
//   function mouseEnter(){
//     console.log("mouse entered")
//   }
//   return <div>

//     <button onClick={
//        function(){console.log("hey")}
//     }> click</button>

//      </div>
// }
// function inputChange(val){
//     console.log(val)
// }
// const App=()=>{
//   return <div>

//  <input onChange={function(elem){
//          inputChange(elem.target.value)


//  }} type="text" placeholder="enter your name"></input>

//   </div>
// }
// const App = () => {


//     return <div onMouseMove={
//         (elem) => {
//                   console.log(elem.clientX,elem.clientY)
//         }
//     } className="box">

//     </div>
// }
const App=()=>{
     const pagescrolling=(val)=>{
        
        console.log("page scrolling... at speed",val);
        if(val>0){
            console.log("upward scrolling")
        }
        else{
            console.log("downward scrolling")
        }
     }
    return( <div onWheel={(elem)=>{
        // console.log(elem.deltaY)
         pagescrolling(elem.deltaY);
    }}>
        <div className="page1"></div>
         <div className="page2"></div>
          <div className="page3"></div>
    </div>)

}

export default App