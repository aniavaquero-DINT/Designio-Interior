
import React from 'react';

interface InputFormProps {
  workDescription: string;
  setWorkDescription: (description: string) => void;
  keyMeasurements: string;
  setKeyMeasurements: (measurements: string) => void;
  onSubmit: () => void;
  isLoading: boolean;
}

const InputForm: React.FC<InputFormProps> = ({
  workDescription,
  setWorkDescription,
  keyMeasurements,
  setKeyMeasurements,
  onSubmit,
  isLoading,
}) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md space-y-4">
      <div>
        <label htmlFor="workDescription" className="block text-sm font-medium text-gray-700 mb-1">
          Descripción del Trabajo
        </label>
        <textarea
          id="workDescription"
          rows={6}
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3 focus:ring-blue-500 focus:border-blue-500 text-gray-800 resize-y"
          placeholder="Ej: Reforma integral de cocina y baño, cambio de puertas, pintar paredes, etc."
          value={workDescription}
          onChange={(e) => setWorkDescription(e.target.value)}
          disabled={isLoading}
          aria-label="Descripción del trabajo a presupuestar"
        ></textarea>
      </div>
      <div>
        <label htmlFor="keyMeasurements" className="block text-sm font-medium text-gray-700 mb-1">
          Mediciones Clave (opcional, para mayor precisión)
        </label>
        <textarea
          id="keyMeasurements"
          rows={4}
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3 focus:ring-blue-500 focus:border-blue-500 text-gray-800 resize-y"
          placeholder="Ej: 5 puertas, 100 m² de pintura, 2 puntos de agua nuevos, 8 puntos de luz nuevos."
          value={keyMeasurements}
          onChange={(e) => setKeyMeasurements(e.target.value)}
          disabled={isLoading}
          aria-label="Mediciones clave para el presupuesto"
        ></textarea>
      </div>
      <button
        type="submit"
        className="w-full py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-semibold text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition duration-150 ease-in-out"
        disabled={isLoading}
        aria-live="polite"
      >
        {isLoading ? 'Generando...' : 'Generar Presupuesto'}
      </button>
    </form>
  );
};

export default InputForm;
    