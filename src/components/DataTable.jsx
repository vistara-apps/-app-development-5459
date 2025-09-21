import React from 'react'

function DataTable({ headers, data, variant = 'static' }) {
  return (
    <div className="chart-container">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-dark-border">
          <thead>
            <tr>
              {headers.map((header, index) => (
                <th
                  key={index}
                  className="px-6 py-3 text-left text-xs font-medium text-dark-text_secondary uppercase tracking-wider"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-dark-border">
            {data.map((row, rowIndex) => (
              <tr key={rowIndex} className={variant === 'interactive' ? 'hover:bg-dark-bg cursor-pointer' : ''}>
                {row.map((cell, cellIndex) => (
                  <td key={cellIndex} className="px-6 py-4 whitespace-nowrap text-sm text-dark-text_primary">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default DataTable