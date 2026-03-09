import { useMemo } from "react";
import { IVehicle } from "../model/ivehicle";
import { STATUS_COLORS, StatusConfig } from "../model/type";
import { IonBadge, IonItem, IonLabel } from "@ionic/react";

interface Props {
  data: IVehicle;
}

const VehicleItem: React.FC<Props> = ({ data }) => {
  // useMemo — аналог computed. Обчислюємо критичний стан пального
  const isLowFuel = useMemo(() => 
    data.fuel < 25 && data.status !== 'offline', 
  [data.fuel, data.status]);

  // Отримуємо колір бейджа з конфігурації
  const badgeColor = STATUS_COLORS[data.status] || 'medium';

  return (
    <IonItem>
      <IonLabel>
        <h2>{data.id}</h2>
        <p>Пальне: {data.fuel}%</p>
        <p>Статус: {StatusConfig[data.status]}</p>
      </IonLabel>

      <IonBadge color={badgeColor} slot="end">
        {StatusConfig[data.status]}
      </IonBadge>

      {isLowFuel && (
        <IonBadge color="danger" slot="end" style={{ marginLeft: '8px' }}>
          УВАГА: ПАЛЬНЕ
        </IonBadge>
      )}
    </IonItem>
  );
};

export default VehicleItem;