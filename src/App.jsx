import React from 'react';
import TableTitle from './components/TableTitle';
import CheeseTable from './components/CheeseTable';

function App() {
  return (
    <div className="table-container">
      <TableTitle />
      <CheeseTable />
    </div>
  );
}

export default App;