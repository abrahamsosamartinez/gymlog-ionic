// Vista principal: historial de entrenamientos.
// Componentes Ionic usados: IonHeader, IonToolbar, IonTitle,
// IonContent, IonSearchbar, IonSegment, IonList, IonFab, IonModal,
// IonAlert (vía useIonAlert) y tarjetas propias (TarjetaEntreno).

import {
  IonButton,
  IonButtons,
  IonContent,
  IonFab,
  IonFabButton,
  IonHeader,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonModal,
  IonPage,
  IonSearchbar,
  IonSegment,
  IonSegmentButton,
  IonTitle,
  IonToolbar,
  useIonAlert,
  useIonToast,
  useIonViewWillEnter,
} from '@ionic/react';
import { add, close, trashOutline } from 'ionicons/icons';
import { useState } from 'react';
import { useHistory } from 'react-router-dom';
import TarjetaEntreno, { fechaLegible } from '../components/TarjetaEntreno';
import TemporizadorDescanso from '../components/TemporizadorDescanso';

import { borrarEntreno, obtenerEntrenos, volumenEntreno, xpEntreno } from '../services/entrenos';

const Entrenos = () => {
  const [entrenos, setEntrenos] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [filtro, setFiltro] = useState('todos');
  const [seleccionado, setSeleccionado] = useState(null);
  const historial = useHistory();
  const [presentarAlerta] = useIonAlert();
  const [presentarToast] = useIonToast();

  // Cada vez que se entra en la vista se recargan los datos, para que
  // un entreno recién añadido aparezca sin reiniciar la app.
  useIonViewWillEnter(() => {
    setEntrenos(obtenerEntrenos());
  });

  const visibles = entrenos.filter((e) => {
    const coincideTexto =
      e.grupoMuscular.toLowerCase().includes(busqueda.toLowerCase()) ||
      e.ejercicios.some((ej) =>
        ej.nombre.toLowerCase().includes(busqueda.toLowerCase())
      );
    const coincideFiltro =
      filtro === 'todos' ||
      (filtro === 'completados' && e.completado) ||
      (filtro === 'pendientes' && !e.completado);
    return coincideTexto && coincideFiltro;
  });

  const confirmarBorrado = (entreno) => {
    presentarAlerta({
      header: 'Borrar entreno',
      message: `¿Seguro que quieres borrar el entreno de ${entreno.grupoMuscular} del ${fechaLegible(entreno.fecha)}?`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Borrar',
          role: 'destructive',
          handler: () => {
            borrarEntreno(entreno.id);
            setEntrenos(obtenerEntrenos());
            setSeleccionado(null);
            presentarToast({ message: 'Entreno borrado', duration: 2000 });
          },
        },
      ],
    });
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>GymLog · Historial</IonTitle>
        </IonToolbar>
        <IonToolbar>
          <IonSearchbar
            placeholder="Buscar por músculo o ejercicio"
            value={busqueda}
            onIonInput={(e) => setBusqueda(e.detail.value ?? '')}
          />
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen>
        <IonSegment
          value={filtro}
          onIonChange={(e) => setFiltro(e.detail.value)}
        >
          <IonSegmentButton value="todos">
            <IonLabel>Todos</IonLabel>
          </IonSegmentButton>
          <IonSegmentButton value="completados">
            <IonLabel>Completados</IonLabel>
          </IonSegmentButton>
          <IonSegmentButton value="pendientes">
            <IonLabel>Pendientes</IonLabel>
          </IonSegmentButton>
        </IonSegment>

        <TemporizadorDescanso />

        {visibles.length === 0 && (
          <p style={{ textAlign: 'center', padding: '24px' }}>
            No hay entrenos que coincidan. Pulsa el botón + para añadir el primero.
          </p>
        )}

        {visibles.map((entreno) => (
          <TarjetaEntreno
            key={entreno.id}
            entreno={entreno}
            alPulsar={setSeleccionado}
          />
        ))}

        {/* Botón flotante para añadir un entreno nuevo */}
        <IonFab vertical="bottom" horizontal="end" slot="fixed">
          <IonFabButton onClick={() => historial.push('/nuevo')}>
            <IonIcon icon={add} />
          </IonFabButton>
        </IonFab>

        {/* Detalle del entreno en una ventana modal */}
        <IonModal isOpen={seleccionado !== null} onDidDismiss={() => setSeleccionado(null)}>
          {seleccionado && (
            <>
              <IonHeader>
                <IonToolbar color="primary">
                  <IonTitle>
                    {seleccionado.grupoMuscular} · {fechaLegible(seleccionado.fecha)}
                  </IonTitle>
                  <IonButtons slot="end">
                    <IonButton onClick={() => setSeleccionado(null)}>
                      <IonIcon icon={close} />
                    </IonButton>
                  </IonButtons>
                </IonToolbar>
              </IonHeader>
              <IonContent className="ion-padding">
                <IonList>
                  {seleccionado.ejercicios.map((ej, i) => (
                    <IonItem key={i}>
                      <IonLabel>
                        <h2>{ej.nombre}</h2>
                        <p>
                          {ej.series} series x {ej.repeticiones} repeticiones x {ej.pesoKg} kg
                        </p>
                      </IonLabel>
                    </IonItem>
                  ))}
                </IonList>
                <p>
                  Volumen total: <strong>{volumenEntreno(seleccionado).toLocaleString('es-ES')} kg</strong>
                  {' · '}XP ganado: <strong>{xpEntreno(seleccionado)}</strong>
                  {' · '}Duración: <strong>{seleccionado.duracionMin} min</strong>
                </p>
                {seleccionado.notas && <p>Notas: {seleccionado.notas}</p>}
                <IonButton
                  expand="block"
                  color="danger"
                  fill="outline"
                  onClick={() => confirmarBorrado(seleccionado)}
                >
                  <IonIcon slot="start" icon={trashOutline} />
                  Borrar entreno
                </IonButton>
              </IonContent>
            </>
          )}
        </IonModal>
      </IonContent>
    </IonPage>
  );
};

export default Entrenos;
