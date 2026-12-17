// Vista de formulario: registrar un entrenamiento nuevo.
// Componentes Ionic usados: IonInput, IonSelect, IonSelectOption,
// IonToggle, IonTextarea, IonDatetime, IonButton, IonList, IonItem
// y toast de confirmación (useIonToast).

import {
  IonButton,
  IonButtons,
  IonContent,
  IonDatetime,
  IonHeader,
  IonIcon,
  IonInput,
  IonItem,
  IonLabel,
  IonList,
  IonPage,
  IonSelect,
  IonSelectOption,
  IonTextarea,
  IonTitle,
  IonToggle,
  IonToolbar,
  useIonToast,
} from '@ionic/react';
import { addCircleOutline, checkmarkCircleOutline, trashOutline } from 'ionicons/icons';
import { useState } from 'react';
import { useHistory } from 'react-router-dom';
import { GRUPOS_MUSCULARES } from '../models/entreno';
import { anadirEntreno } from '../services/entrenos';

const NuevoEntreno = () => {
  const historial = useHistory();
  const [presentarToast] = useIonToast();

  const [grupo, setGrupo] = useState('Brazo');
  const [fecha, setFecha] = useState(new Date().toISOString().slice(0, 10));
  const [duracion, setDuracion] = useState('60');
  const [completado, setCompletado] = useState(true);
  const [notas, setNotas] = useState('');
  const [ejercicios, setEjercicios] = useState([]);

  // Campos del ejercicio que se está escribiendo.
  const [nombreEj, setNombreEj] = useState('');
  const [series, setSeries] = useState('4');
  const [repeticiones, setRepeticiones] = useState('10');
  const [peso, setPeso] = useState('20');

  const anadirEjercicio = () => {
    if (nombreEj.trim() === '') {
      presentarToast({ message: 'Escribe el nombre del ejercicio', duration: 2000, color: 'warning' });
      return;
    }
    setEjercicios([
      ...ejercicios,
      {
        nombre: nombreEj.trim(),
        series: Number(series) || 0,
        repeticiones: Number(repeticiones) || 0,
        pesoKg: Number(peso) || 0,
      },
    ]);
    setNombreEj('');
  };

  const quitarEjercicio = (indice) => {
    setEjercicios(ejercicios.filter((_, i) => i !== indice));
  };

  const guardar = () => {
    if (ejercicios.length === 0) {
      presentarToast({
        message: 'Añade al menos un ejercicio antes de guardar',
        duration: 2500,
        color: 'warning',
      });
      return;
    }
    anadirEntreno({
      fecha,
      grupoMuscular: grupo,
      ejercicios,
      duracionMin: Number(duracion) || 0,
      completado,
      notas: notas.trim(),
    });
    presentarToast({
      message: 'Entreno guardado. ¡Buen trabajo!',
      duration: 2500,
      color: 'success',
    });
    historial.push('/entrenos');
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Nuevo entreno</IonTitle>
          <IonButtons slot="end">
            <IonButton onClick={() => historial.push('/entrenos')}>Cancelar</IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <IonList>
          <IonItem>
            <IonSelect
              label="Grupo muscular"
              value={grupo}
              onIonChange={(e) => setGrupo(e.detail.value)}
            >
              {GRUPOS_MUSCULARES.map((g) => (
                <IonSelectOption key={g} value={g}>
                  {g}
                </IonSelectOption>
              ))}
            </IonSelect>
          </IonItem>

          <IonItem>
            <IonLabel>Fecha</IonLabel>
            <IonDatetime
              presentation="date"
              value={fecha}
              onIonChange={(e) => setFecha(String(e.detail.value).slice(0, 10))}
            />
          </IonItem>

          <IonItem>
            <IonInput
              label="Duración (minutos)"
              type="number"
              value={duracion}
              onIonInput={(e) => setDuracion(e.detail.value ?? '')}
            />
          </IonItem>

          <IonItem>
            <IonToggle
              checked={completado}
              onIonChange={(e) => setCompletado(e.detail.checked)}
            >
              Entreno completado
            </IonToggle>
          </IonItem>
        </IonList>

        <h2 style={{ marginTop: '24px' }}>Ejercicios</h2>
        <IonList>
          <IonItem>
            <IonInput
              label="Nombre del ejercicio"
              placeholder="Ej.: Curl con barra"
              value={nombreEj}
              onIonInput={(e) => setNombreEj(e.detail.value ?? '')}
            />
          </IonItem>
          <IonItem>
            <IonInput
              label="Series"
              type="number"
              value={series}
              onIonInput={(e) => setSeries(e.detail.value ?? '')}
            />
            <IonInput
              label="Repeticiones"
              type="number"
              value={repeticiones}
              onIonInput={(e) => setRepeticiones(e.detail.value ?? '')}
            />
            <IonInput
              label="Peso (kg)"
              type="number"
              value={peso}
              onIonInput={(e) => setPeso(e.detail.value ?? '')}
            />
          </IonItem>
        </IonList>
        <IonButton expand="block" fill="outline" onClick={anadirEjercicio}>
          <IonIcon slot="start" icon={addCircleOutline} />
          Añadir ejercicio a la lista
        </IonButton>

        {ejercicios.length > 0 && (
          <IonList>
            {ejercicios.map((ej, i) => (
              <IonItem key={i}>
                <IonLabel>
                  {ej.nombre} — {ej.series} x {ej.repeticiones} x {ej.pesoKg} kg
                </IonLabel>
                <IonButton fill="clear" color="danger" onClick={() => quitarEjercicio(i)}>
                  <IonIcon icon={trashOutline} />
                </IonButton>
              </IonItem>
            ))}
          </IonList>
        )}

        <IonItem style={{ marginTop: '16px' }}>
          <IonTextarea
            label="Notas (opcional)"
            placeholder="Cómo te has sentido, si has subido peso..."
            value={notas}
            onIonInput={(e) => setNotas(e.detail.value ?? '')}
            autoGrow
          />
        </IonItem>

        <IonButton expand="block" color="primary" style={{ marginTop: '24px' }} onClick={guardar}>
          <IonIcon slot="start" icon={checkmarkCircleOutline} />
          Guardar entreno
        </IonButton>
      </IonContent>
    </IonPage>
  );
};

export default NuevoEntreno;
