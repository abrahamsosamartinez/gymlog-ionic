// Vista de progreso: estadísticas y rangos por músculo (gamificación).
// Componentes Ionic usados: IonCard, IonProgressBar, IonBadge,
// IonGrid/IonRow/IonCol para las cifras y IonList/IonItem.

import {
  IonBadge,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonCol,
  IonContent,
  IonGrid,
  IonHeader,
  IonItem,
  IonLabel,
  IonList,
  IonPage,
  IonProgressBar,
  IonRow,
  IonTitle,
  IonToolbar,
  useIonViewWillEnter,
} from '@ionic/react';
import { useState } from 'react';
import { GRUPOS_MUSCULARES } from '../models/entreno';
import { estadisticas, obtenerEntrenos, progresoDeGrupo } from '../services/entrenos';

// Color de la insignia según el rango.
const COLOR_RANGO = {
  Bronce: 'warning',
  Plata: 'medium',
  Oro: 'warning',
  Platino: 'secondary',
  Diamante: 'primary',
  Maestro: 'danger',
};

const Progreso = () => {
  const [entrenos, setEntrenos] = useState([]);

  useIonViewWillEnter(() => {
    setEntrenos(obtenerEntrenos());
  });

  const stats = estadisticas(entrenos);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Tu progreso</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen>
        <IonCard>
          <IonCardHeader>
            <IonCardTitle>Resumen</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            <IonGrid>
              <IonRow>
                <IonCol size="6">
                  <h2>{stats.completados}</h2>
                  <p>Entrenos completados</p>
                </IonCol>
                <IonCol size="6">
                  <h2>{stats.xpTotal.toLocaleString('es-ES')} XP</h2>
                  <p>Experiencia total</p>
                </IonCol>
              </IonRow>
              <IonRow>
                <IonCol size="6">
                  <h2>{stats.volumenTotal.toLocaleString('es-ES')} kg</h2>
                  <p>Volumen levantado</p>
                </IonCol>
                <IonCol size="6">
                  <h2>{stats.grupoFavorito}</h2>
                  <p>Grupo favorito</p>
                </IonCol>
              </IonRow>
            </IonGrid>
          </IonCardContent>
        </IonCard>

        <IonCard>
          <IonCardHeader>
            <IonCardTitle>Rangos por músculo</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            <p>
              Cada entreno completado da XP según el volumen levantado
              (series x repeticiones x peso). Al acumular XP, el músculo
              sube de rango: Bronce, Plata, Oro, Platino, Diamante y Maestro.
            </p>
            <IonList>
              {GRUPOS_MUSCULARES.map((grupo) => {
                const progreso = progresoDeGrupo(entrenos, grupo);
                return (
                  <IonItem key={grupo}>
                    <IonLabel>
                      <h2>
                        {grupo}{' '}
                        <IonBadge color={COLOR_RANGO[progreso.rango]}>
                          {progreso.rango}
                        </IonBadge>
                      </h2>
                      <IonProgressBar
                        value={progreso.progreso}
                        color="primary"
                        style={{ margin: '8px 0' }}
                      />
                      <p>
                        {progreso.xp.toLocaleString('es-ES')} XP
                        {progreso.xpSiguienteRango !== null
                          ? ` · siguiente rango a los ${progreso.xpSiguienteRango.toLocaleString('es-ES')} XP`
                          : ' · rango máximo alcanzado'}
                      </p>
                    </IonLabel>
                  </IonItem>
                );
              })}
            </IonList>
          </IonCardContent>
        </IonCard>
      </IonContent>
    </IonPage>
  );
};

export default Progreso;
