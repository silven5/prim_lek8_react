import { StatusType } from './type';

export interface IVehicle {
  id: string;
  status: StatusType;
  //Паливо в літрах
  fuel: number;
}
