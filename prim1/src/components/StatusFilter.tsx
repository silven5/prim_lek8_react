import { IonItem, IonLabel, IonSelect, IonSelectOption } from "@ionic/react";
import { StatusConfig, StatusType } from "../model/type";

interface Props {
  value: StatusType | 'all';
  onFilterChange: (val: StatusType | 'all') => void;
}

export const StatusFilter: React.FC<Props> = ({ value, onFilterChange }) => {
  return (
    <IonItem>
      <IonLabel>Статус</IonLabel>
      <IonSelect value={value} onIonChange={e => onFilterChange(e.detail.value)}>
        <IonSelectOption value="all">Усі</IonSelectOption>
        {Object.entries(StatusConfig).map(([key, label]) => (
          <IonSelectOption key={key} value={key}>{label}</IonSelectOption>
        ))}
      </IonSelect>
    </IonItem>
  );
};