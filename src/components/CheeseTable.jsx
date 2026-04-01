import React from 'react';

const CheeseTable = () => {
  const headers = ["Cl", "Ca", "Fe", "Mg", "P", "K", "Na", "Zn", "Cu", "Mn", "Se"];
  const rows = [
    { name: "Swiss", data: [2.8, 79, 10, 1, 57, 2, 8, 29, 2, 0, 26] },
    { name: "Feta", data: [2.2, 49, 4, 5, 34, 2, 46, 19, 2, 1, 21] },
    { name: "Cheddar", data: [3, 72, 4, 7, 51, 3, 26, 21, 2, 1, 20] },
    { name: "Mozzarella", data: [2.8, 51, 2, 5, 35, 2, 26, 19, 1, 1, 24] },
    { name: "Cottage", data: [3.3, 8, 0, 2, 16, 3, 15, 3, 1, 0, 14] }
  ];

  return (
    <table className="cheese-table">
      <thead>
        <tr>
          <th></th>
          {headers.map(h => <th key={h}>{h} ●</th>)}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i}>
            <td className="cheese-name">{row.name}</td>
            {row.data.map((val, j) => <td key={j}>{val}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default CheeseTable;