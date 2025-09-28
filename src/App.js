import { useState } from 'react';
import './App.css';
import Button from './components/Button';

function App() {
//  let images = Paintings();
  let [images, updateImages] = useState([
    {
      picture: 'p1.jpg',
      name: 'painting 1',
    },{
      picture: 'p2.jpg',
      name: 'painting 2',
    },{
      picture: 'p3.jpg',
      name: 'painting 3',
    },{
      picture: 'p1.jpg',
      name: 'painting 1',
    },{
      picture: 'p2.jpg',
      name: 'painting 2',
    },{
      picture: 'p3.jpg',
      name: 'painting 3',
    }
  ]
)

  return (
    <div>
      <header>
        <h1>
          Web-Page
        </h1>
        <h3>
          Gallery
        </h3>
        <button onClick={()=>{
          images.push({
            picture: 'p1.jpg',
            name: 'painting 1',
          },{
            picture: 'p2.jpg',
            name: 'painting 2',
          },{
            picture: 'p3.jpg',
            name: 'painting 3',
          }
        )
        updateImages([...images])
        }}>Click me</button>
        <table>
          <tbody>
            <td>{images.map(picture=><Button MoreImages={picture}></Button>)}
            </td>
          </tbody>
        </table>
        
      </header>
    </div>
  );
}

export default App;