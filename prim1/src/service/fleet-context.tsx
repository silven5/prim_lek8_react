import { createContext, useMemo, useState } from "react";
import { StatusType } from "../model/type";
import { IVehicle } from "../model/ivehicle";
//! Створюємо контекст для автомобільного парку
export const FleetContext = createContext<any>(null);
// !Провайдер для контексту, який надає дані та функції для роботи з автомобільним парком
export const FleetProvider: React.FC<{children: React.ReactNode}> = ({ children }) => {
  const [vehicles] = useState<IVehicle[]>([
    { id: 'TR-01', status: 'active', fuel: 85 },
    { id: 'TR-02', status: 'maintenance', fuel: 20 },
    { id: 'TR-03', status: 'active', fuel: 45 },
    { id: 'TR-04', status: 'offline', fuel: 10 },
    { id: 'TR-05', status: 'in-transit', fuel: 60 },
  ]);
  const [filter, setFilter] = useState<StatusType | 'all'>('all');

  //! Аналог computed() в Angular — useMemo()
  //! Перераховується лише тоді, коли змінюється vehicles або filter
  const filteredVehicles = useMemo(() => {
    return filter === 'all' ? vehicles : vehicles.filter(v => v.status === filter);
  }, [vehicles, filter]);

//! Використання FleetContext.Provider 
// !для надання доступу до даних та функцій у всьому додатку
  return (
    <FleetContext.Provider value={{ filteredVehicles, filter, setFilter }}>
      {children}
    </FleetContext.Provider>
  );
};