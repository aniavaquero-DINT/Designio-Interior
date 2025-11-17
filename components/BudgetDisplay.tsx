
import React from 'react';
import { GeneratedBudgetItem, BudgetCategory } from '../types';

interface BudgetDisplayProps {
  budget: GeneratedBudgetItem[];
}

const BudgetDisplay: React.FC<BudgetDisplayProps> = ({ budget }) => {
  if (budget.length === 0) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-md text-center text-gray-600">
        <p>El presupuesto generado aparecerá aquí.</p>
        <p>Introduce la descripción del trabajo y las mediciones clave para empezar.</p>
      </div>
    );
  }

  const generateMarkdownTable = (items: GeneratedBudgetItem[]): string => {
    let markdown = `## Presupuesto Detallado\n\n`;
    markdown += `| Categoría | Código | Partida (Descripción Estándar) | Unidad | Cantidad | Precio Unitario | Precio Total |\n`;
    markdown += `| :-------- | :----- | :----------------------------- | :----- | :------- | :-------------- | :----------- |\n`;

    let currentCategory: BudgetCategory | undefined = undefined;

    // The budget is already sorted by category from budgetService.ts
    for (const item of items) {
      if (item.category !== currentCategory) {
        if (currentCategory !== undefined) {
          markdown += `|           |        |                                |        |          |                 |              |\n`; // Separator
        }
        markdown += `| **${item.category}** |        |                                |        |          |                 |              |\n`;
        currentCategory = item.category;
      }
      markdown += `|           | ${item.code} | ${item.description} | ${item.unit} | ${item.quantity} | ${item.priceUnit} | ${item.priceTotal} |\n`;
    }

    return markdown;
  };

  const escapeCsvField = (field: string | number): string => {
    const stringField = String(field); // Ensure it's a string
    // If the field contains a semicolon, double quote, or newline, enclose it in double quotes
    if (stringField.includes(';') || stringField.includes('"') || stringField.includes('\n') || stringField.includes('\r')) {
      // Escape double quotes by replacing them with two double quotes
      return `"${stringField.replace(/"/g, '""')}"`;
    }
    return stringField;
  };

  const handleDownloadExcel = () => {
    if (budget.length === 0) return;

    const csvRows: string[] = [];
    const headers = [
      'Categoría',
      'Código',
      'Partida (Descripción Estándar)',
      'Unidad',
      'Cantidad',
      'Precio Unitario',
      'Precio Total',
    ];
    csvRows.push(headers.map(escapeCsvField).join(';')); // Use semicolon as delimiter for Excel compatibility in Spanish locales

    let currentCategory: BudgetCategory | undefined = undefined;

    for (const item of budget) {
      if (item.category !== currentCategory) {
        if (currentCategory !== undefined) {
          // Add an empty row for separation, mimicking the markdown structure
          csvRows.push(';;;;;;;');
        }
        // Add a row for the category header, escape the category name
        csvRows.push(`${escapeCsvField(item.category)};;;;;;;`);
        currentCategory = item.category;
      }
      // Add the item row, ensuring proper escaping
      // The first column for an item is empty in the markdown, so it's empty in CSV too
      csvRows.push(
        ` ;${escapeCsvField(item.code)};${escapeCsvField(item.description)};${escapeCsvField(item.unit)};${escapeCsvField(item.quantity)};${escapeCsvField(item.priceUnit)};${escapeCsvField(item.priceTotal)}`
      );
    }

    const csvString = csvRows.join('\n');
    const blob = new Blob([new Uint8Array([0xEF, 0xBB, 0xBF]), csvString], { // Add BOM for UTF-8 compatibility in Excel
      type: 'text/csv;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'presupuesto_designio_interior.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const markdownContent = generateMarkdownTable(budget);

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Presupuesto Generado</h2>
      <div className="bg-gray-50 p-4 rounded-md border border-gray-200 overflow-x-auto">
        <pre className="whitespace-pre-wrap text-sm font-mono text-gray-900 leading-relaxed">
          {markdownContent}
        </pre>
      </div>
      <p className="mt-4 text-sm text-gray-600">
        Este presupuesto está listo para ser rellenado por tus proveedores. Las columnas "Precio Unitario" y "Precio Total" se han dejado en blanco.
      </p>
      {budget.length > 0 && (
        <button
          onClick={handleDownloadExcel}
          className="mt-6 w-full py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-semibold text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed transition duration-150 ease-in-out"
          aria-label="Descargar presupuesto en formato Excel"
        >
          Descargar como Excel (CSV)
        </button>
      )}
    </div>
  );
};

export default BudgetDisplay;