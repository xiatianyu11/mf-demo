import React, { useEffect,useState } from "react";
import { lazyRemote } from "./lazyRemote";



// 远程加载模块
const RemoteHello = lazyRemote(
    "http://localhost:3001/remoteEntry.js",
    "remoteApp",
    "./Hello"
    );
const RemoteWorld = lazyRemote(
    "http://localhost:3001/remoteEntry.js",
    "remoteApp",
    "./World"
    );
const Remote2Hello = lazyRemote(
    "http://localhost:3002/remoteEntry.js",
    "remoteApp2",
    "./Hello"
    );
const Remote2World = lazyRemote(
    "http://localhost:3002/remoteEntry.js",
    "remoteApp2",
    "./World"
    );
export default function App() {



const [show, setShow] = useState(false);
const [show1, setShow1] = useState(false);

const [show2, setShow2] = useState(false);

const [show3, setShow3] = useState(false);
  return (
    <div>
      <h1>Host Application</h1>
      {!show && (
        <button onClick={() => setShow(true)}>
          Click to show Remote Hello
        </button>
      )}

      {!show1 && (
        <button onClick={() => setShow1(true)}>
          Click to show Remote World
        </button>
      )}

      {!show2 && (
        <button onClick={() => setShow2(true)}>
          Click to show Remote2 Hello
        </button>
      )}

      {!show3 && (
        <button onClick={() => setShow3(true)}>
          Click to show Remote2 World
        </button>
      )}

      {show && (
        <React.Suspense fallback={<div>Loading remote...</div>}>
          <RemoteHello />
        </React.Suspense>
      )}

      {show1 && (
        <React.Suspense fallback={<div>Loading remote...</div>}>
          <RemoteWorld />
        </React.Suspense>
      )}

      {show2 && (
        <React.Suspense fallback={<div>Loading remote...</div>}>
          <Remote2Hello />
        </React.Suspense>
      )}

      {show3 && (
        <React.Suspense fallback={<div>Loading remote...</div>}>
          <Remote2World />
        </React.Suspense>
      )}
    </div>
  );
}
