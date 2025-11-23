import { useEffect, useState } from 'react';
import './App.css'

function App() {
  const [school, setSchool] = useState(1);

  const MAX = 50;
  const MIN = 0;

  const plus = () => {
    setSchool(prev => {
      const next = prev + 5;
      return next > MAX ? MAX : next;
    });
  };

  const minusCancel = (status) => {
    if (status === 'minus') {
      setSchool(prev => {
        const next = prev - 5;
        return next < MIN ? MIN : next;
      });
    } else {
      setSchool(MIN);
    }
  };

  useEffect(() => {
    console.log(school);
  }, [school]);

  return (
    <div>
      <h2>
        state: {school}
      </h2>

      <button onClick={plus} disabled={school >= MAX}>Click</button>

      <button onClick={() => minusCancel('minus')} disabled={school <= MIN}>
        Minus
      </button>

      <button onClick={() => minusCancel('cancel')}>Cancel</button>


      
    </div>
  );
}

export default App;