
import React, { useState, useCallback, useEffect } from 'react';
import InputForm from './components/InputForm';
import BudgetDisplay from './components/BudgetDisplay';
import LoadingSpinner from './components/LoadingSpinner';
import { generateBudget, retryWithExponentialBackoff } from './services/budgetService';
import { GeneratedBudgetItem } from './types';
import { DEFAULT_WORK_DESCRIPTION, DEFAULT_KEY_MEASUREMENTS } from './constants';

const App: React.FC = () => {
  const [workDescription, setWorkDescription] = useState<string>(DEFAULT_WORK_DESCRIPTION.trim());
  const [keyMeasurements, setKeyMeasurements] = useState<string>(DEFAULT_KEY_MEASUREMENTS.trim());
  const [generatedBudget, setGeneratedBudget] = useState<GeneratedBudgetItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateBudget = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setGeneratedBudget([]);
    try {
      const budget = await retryWithExponentialBackoff(
        generateBudget,
        [workDescription, keyMeasurements],
        4, // max retries: increased to give AI service more recovery time
        1500 // initial delay: increased to 1.5 seconds
      );
      setGeneratedBudget(budget);
    } catch (err: any) {
      console.error('Error generating budget after retries:', err);
      // Provide a more specific error message based on retry outcome
      if (err.message === "API_OVERLOADED_FALLBACK_TO_MOCK") {
        setError("El servicio de IA está temporalmente sobrecargado o no disponible. Se muestra un presupuesto estimado (offline) como demostración.");
        // Re-run generateBudget with the fallback logic activated
        setGeneratedBudget(await generateBudget(workDescription, keyMeasurements));
      } else {
        setError(`Error al generar el presupuesto: ${err.message || 'El servicio de IA no está disponible en este momento. Por favor, inténtalo de nuevo más tarde.'}`);
      }
    } finally {
      setIsLoading(false);
    }
  }, [workDescription, keyMeasurements]);

  // Generate budget on initial load with default values
  useEffect(() => {
    handleGenerateBudget();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Empty dependency array means this runs once on mount

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl w-full space-y-8">
        <h1 className="text-4xl font-extrabold text-gray-900 text-center tracking-tight sm:text-5xl md:text-6xl">
          <span className="block text-blue-600">Designio Interior</span>
          <span className="block text-gray-700 text-3xl sm:text-4xl mt-2">Presupuestador de Reformas</span>
        </h1>
        <p className="text-center text-gray-600 text-lg sm:text-xl max-w-2xl mx-auto">
          Genera presupuestos detallados para reformas de construcción, aplicando lógica de inclusión y dependencias para una estimación precisa y lista para tus proveedores.
        </p>

        {error && (
          <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-md" role="alert">
            <p className="font-bold">¡Error!</p>
            <p>{error}</p>
          </div>
        )}

        <InputForm
          workDescription={workDescription}
          setWorkDescription={setWorkDescription}
          keyMeasurements={keyMeasurements}
          setKeyMeasurements={setKeyMeasurements}
          onSubmit={handleGenerateBudget}
          isLoading={isLoading}
        />

        {isLoading ? (
          <LoadingSpinner />
        ) : (
          <BudgetDisplay budget={generatedBudget} />
        )}
      </div>
    </div>
  );
};

export default App;