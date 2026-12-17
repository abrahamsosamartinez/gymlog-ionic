// Componente reutilizable: la tarjeta que resume un entreno.
// Se usa en la lista del historial; al pulsarla se abre el detalle.

import {
  IonBadge,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonChip,
  IonIcon,
  IonLabel,
} from '@ionic/react';
import { barbellOutline, timeOutline, trophyOutline } from 'ionicons/icons';

import { volumenEntreno, xpEntreno } from '../services/entrenos';

/** Formatea una fecha ISO a algo legible: 16 dic 2026. */
export function fechaLegible(fechaIso) {
  const fecha = new Date(fechaIso + 'T00:00:00');
  return fecha.toLocaleDateString('es-ES', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

const TarjetaEntreno = ({ entreno, alPulsar }) => {
  return (
    <IonCard button onClick={() => alPulsar(entreno)}>
      <IonCardHeader>
        <IonCardSubtitle>{fechaLegible(entreno.fecha)}</IonCardSubtitle>
        <IonCardTitle>
          {entreno.grupoMuscular}{' '}
          {entreno.completado ? (
            <IonBadge color="success">Completado</IonBadge>
          ) : (
            <IonBadge color="warning">Pendiente</IonBadge>
          )}
        </IonCardTitle>
      </IonCardHeader>
      <IonCardContent>
        <p>
          {entreno.ejercicios.map((ej) => ej.nombre).join(' · ')}
        </p>
        <div style={{ marginTop: '8px' }}>
          <IonChip>
            <IonIcon icon={barbellOutline} />
            <IonLabel>{volumenEntreno(entreno).toLocaleString('es-ES')} kg de volumen</IonLabel>
          </IonChip>
          <IonChip>
            <IonIcon icon={timeOutline} />
            <IonLabel>{entreno.duracionMin} min</IonLabel>
          </IonChip>
          <IonChip color="primary">
            <IonIcon icon={trophyOutline} />
            <IonLabel>+{xpEntreno(entreno)} XP</IonLabel>
          </IonChip>
        </div>
      </IonCardContent>
    </IonCard>
  );
};

export default TarjetaEntreno;
