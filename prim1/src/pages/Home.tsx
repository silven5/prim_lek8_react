import { IonContent, IonHeader, IonList, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import ExploreContainer from '../components/ExploreContainer';
import './Home.css';
import { useContext } from 'react';
import { FleetContext } from '../service/fleet-context';
import { StatusFilter } from '../components/StatusFilter';
import VehicleItem from '../components/VehicleItem';
const Home: React.FC = () => {
  const { filteredVehicles, filter, setFilter } = useContext(FleetContext);
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar><IonTitle>Логістика Хаб</IonTitle></IonToolbar>
      </IonHeader>
      <IonContent>
        {/* Передаємо стан та функцію зміни (аналог двостороннього зв'язку) */}
        <StatusFilter value={filter} onFilterChange={setFilter} />

        <IonList>
          {filteredVehicles.map((v: any) => (
            <VehicleItem key={v.id} data={v} />
          ))}
        </IonList>
      
      </IonContent>
    </IonPage>
  );
};

export default Home;
