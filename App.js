
    /**
     * single html element
     *  <h1>
     *      Helllo world React12
     *  </h1>
     */

// const heading = React.createElement('h1',
//     { id: 'abc', xyz: 'abc' }
//     , 'Helllo world React12');
//     console.log(heading)



/**
 *  nested html elements
 *  <div id="parent">
 *     <div id="child">
 *         <h1>
 *         Helllo world React12
 *         </h1>
 *     </div>
 *  </div> 
 * 
 * */
// const parent = React.createElement('div',{id:'parent'} , 
//     React.createElement('div',{id:'child'},
//         React.createElement('h1',{},'Hello from react nested')

//     ))
//     console.log(parent)


/**
 *  if we have siblings
 *  <div id="parent">
 *     <div id="child">
 *         <h1>
 *         Helllo world React h1
 *         </h1>
 *          <h2>
 *         Helllo world React h2
 *         </h2>
 *     </div>
 *  </div> 
 * 
 * */
const parent = React.createElement('div',{id:'parent'} , 
    React.createElement('div',{id:'child'},
       [ React.createElement('h1',{},'Hello from react nested 1'),React.createElement('h2',{},'Hello from react nested 2')]

    ))
    console.log(parent)

    // as of now the child increases and this code becomes difficult to manage so we use JSX


const root = ReactDOM.createRoot(document.getElementById('root'));;
root.render(parent);
