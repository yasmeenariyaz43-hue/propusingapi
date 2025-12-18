import React, { createContext, useContext } from 'react';

// 1. Create the Context
const AppContext = createContext();

// Component 6: Consumes 'e' from Context
const Component6 = () => {
  const { e } = useContext(AppContext);
  return (
    <div style={{ border: '1px solid #ddd', padding: '10px' }}>
      <h4>This is prop e: {e}</h4>
    </div>
  );
};

// Component 5: Consumes 'f' from Context, renders Component6
const Component5 = () => {
  const { f } = useContext(AppContext);
  return (
    <div style={{ border: '1px solid #ddd', padding: '10px' }}>
      <h4>This is prop f: {f}</h4>
      <Component6 />
    </div>
  );
};

// Component 4: Consumes 'c' and 'd' from Context, renders Component5
const Component4 = () => {
  const { c, d } = useContext(AppContext);
  return (
    <div style={{ border: '1px solid #ddd', padding: '10px' }}>
      <h4>This is prop c: {c}</h4>
      <h4>This is prop d: {d}</h4>
      <Component5 />
    </div>
  );
};

// Component 3: Consumes 'a' and 'b' from Context, renders Component4
const Component3 = () => {
  const { a, b } = useContext(AppContext);
  return (
    <div style={{ border: '1px solid #ddd', padding: '10px' }}>
      <h4>This is prop a: {a}</h4>
      <h4>This is prop b: {b}</h4>
      <Component4 />
    </div>
  );
};

// Component 2: Uses NO props, consumes NO context. Just forwards children.
const Component2 = () => (
  <div style={{ border: '1px solid #ddd', padding: '10px', backgroundColor: '#0c0a0aff' }}>
    <p><em>Component 2 (Completely unaware of data)</em></p>
    <Component3 />
  </div>
);

// Component 1: The Provider (Source of truth)
export default function Component1() {
  const sharedValues = {
    a: "Alpha",
    b: "Bravo",
    c: "Charlie",
    d: "Delta",
    e: "Echo",
    f: "Foxtrot"
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Solving Prop Drilling with Context API</h1>
      
      {/* 2. Wrap the tree with the Provider and provide the value */}
      <AppContext.Provider value={sharedValues}>
        <Component2 />
      </AppContext.Provider>
      
    </div>
  );
}
