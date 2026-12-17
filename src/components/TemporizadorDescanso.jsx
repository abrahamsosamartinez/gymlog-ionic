// Temporizador de descanso entre series.
// Componente con estado propio: cuenta atrás con setInterval y
// avisa con un toast al terminar.

import { IonButton, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonIcon, IonProgressBar, useIonToast } from '@ionic/react';
import { timerOutline } from 'ionicons/icons';
import { useEffect, useRef, useState } from 'react';

const TemporizadorDescanso = () => {
  const [total, setTotal] = useState(90);
  const [restante, setRestante] = useState(0);
  const intervalo = useRef(null);
  const [presentarToast] = useIonToast();

  const parar = () => {
    if (intervalo.current !== null) {
      window.clearInterval(intervalo.current);
      intervalo.current = null;
    }
  };

  const empezar = (segundos) => {
    parar();
    setTotal(segundos);
    setRestante(segundos);
    intervalo.current = window.setInterval(() => {
      setRestante((anterior) => {
        if (anterior <= 1) {
          parar();
          presentarToast({
            message: 'Descanso terminado. ¡A por la siguiente serie!',
            duration: 2500,
            color: 'success',
          });
          return 0;
        }
        return anterior - 1;
      });
    }, 1000);
  };

  // Al salir de la vista, se limpia el intervalo para no dejarlo corriendo.
  useEffect(() => parar, []);

  const minutos = Math.floor(restante / 60);
  const segundos = restante % 60;

  return (
    <IonCard>
      <IonCardHeader>
        <IonCardTitle>
          <IonIcon icon={timerOutline} /> Descanso entre series
        </IonCardTitle>
      </IonCardHeader>
      <IonCardContent>
        <h1 style={{ textAlign: 'center', fontSize: '2.4rem', margin: '4px 0' }}>
          {minutos}:{segundos.toString().padStart(2, '0')}
        </h1>
        <IonProgressBar value={total === 0 ? 0 : restante / total} />
        <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', marginTop: '12px' }}>
          <IonButton size="small" onClick={() => empezar(60)}>60 s</IonButton>
          <IonButton size="small" onClick={() => empezar(90)}>90 s</IonButton>
          <IonButton size="small" onClick={() => empezar(120)}>120 s</IonButton>
          <IonButton size="small" fill="outline" color="medium" onClick={() => { parar(); setRestante(0); }}>
            Parar
          </IonButton>
        </div>
      </IonCardContent>
    </IonCard>
  );
};

export default TemporizadorDescanso;
