// Vista de rutinas semanales.
// Componentes Ionic usados: IonCard, IonToggle, IonBadge, IonChip,
// IonButton y toast. El interruptor guarda el cambio con el servicio.

import {
  IonBadge,
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonChip,
  IonContent,
  IonHeader,
  IonIcon,
  IonLabel,
  IonPage,
  IonTitle,
  IonToggle,
  IonToolbar,
  useIonToast,
  useIonViewWillEnter,
} from '@ionic/react';
import { calendarOutline, playOutline } from 'ionicons/icons';
import { useState } from 'react';
import { useHistory } from 'react-router-dom';

import { cambiarRutinaActiva, obtenerRutinas } from '../services/entrenos';

const Rutinas = () => {
  const [rutinas, setRutinas] = useState([]);
  const historial = useHistory();
  const [presentarToast] = useIonToast();

  useIonViewWillEnter(() => {
    setRutinas(obtenerRutinas());
  });

  const alCambiarActiva = (rutina, activa) => {
    setRutinas(cambiarRutinaActiva(rutina.id, activa));
    presentarToast({
      message: activa
        ? `Rutina "${rutina.nombre}" activada`
        : `Rutina "${rutina.nombre}" desactivada`,
      duration: 2000,
    });
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Rutinas semanales</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen>
        <p className="ion-padding" style={{ paddingBottom: 0 }}>
          Tu semana de entrenamiento. Activa o desactiva rutinas con el
          interruptor y pulsa «Empezar» para registrar el entreno de hoy.
        </p>

        {rutinas.map((rutina) => (
          <IonCard key={rutina.id} style={{ opacity: rutina.activa ? 1 : 0.55 }}>
            <IonCardHeader>
              <IonCardSubtitle>
                <IonIcon icon={calendarOutline} /> {rutina.dia} · {rutina.grupoMuscular}
              </IonCardSubtitle>
              <IonCardTitle>
                {rutina.nombre}{' '}
                {rutina.activa ? (
                  <IonBadge color="success">Activa</IonBadge>
                ) : (
                  <IonBadge color="medium">En pausa</IonBadge>
                )}
              </IonCardTitle>
            </IonCardHeader>
            <IonCardContent>
              <div>
                {rutina.ejercicios.map((ej) => (
                  <IonChip key={ej}>
                    <IonLabel>{ej}</IonLabel>
                  </IonChip>
                ))}
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginTop: '12px',
                }}
              >
                <IonToggle
                  checked={rutina.activa}
                  onIonChange={(e) => alCambiarActiva(rutina, e.detail.checked)}
                >
                  Activa
                </IonToggle>
                <IonButton
                  size="small"
                  disabled={!rutina.activa}
                  onClick={() => historial.push('/nuevo')}
                >
                  <IonIcon slot="start" icon={playOutline} />
                  Empezar
                </IonButton>
              </div>
            </IonCardContent>
          </IonCard>
        ))}
      </IonContent>
    </IonPage>
  );
};

export default Rutinas;
