import { createContext, useContext, useEffect, useState, ReactNode } from "react";

type ImcContextType = {
  peso: number;
  altura: number;
  imc: number;
  clasificacion: string;
  subirPeso: () => void;
  bajarPeso: () => void;
  subirAltura: () => void;
  bajarAltura: () => void;
};

const ImcContext =createContext<ImcContextType>({} as ImcContextType);

export function ImcProvider({ children }: { children: ReactNode }) {
  const [peso, setPeso] = useState<number>(70);
  const [altura, setAltura] = useState<number>(1.7);
  const [imc, setImc] = useState<number>(0);
  const [clasificacion, setClasificacion] = useState<string>("");

  useEffect(() => {
    if (altura === 0) return;

    const calculo = peso / (altura * altura);
    setImc(calculo);

    let texto = "";

    if (calculo < 18.5) {
      texto = "bajo peso";
    } else if (calculo >= 18.5 && calculo < 25) {
      texto = "Peso normal";
    } else if (calculo >= 25 && calculo < 30) {
      texto = "Sobrepeso";
    } else {
      texto = "Obesidad";
    }

    setClasificacion(texto);
  }, [peso, altura]);

  function subirPeso() {
    setPeso((valorActual) => {
      return valorActual + 1;
    });
  }

  function bajarPeso() {
    setPeso((valorActual) => {
      return valorActual - 1;
    });
  }

  function subirAltura() {
    setAltura((valorActual) => {
      const nuevaAltura = valorActual + 0.01;
      return Number(nuevaAltura.toFixed(2));
    });
  }
  
  function bajarAltura() {
    setAltura((valorActual) => {
      const nuevaAltura = valorActual - 0.01;
      return Number(nuevaAltura.toFixed(2));
    });
  }

  return (
    <ImcContext.Provider
      value={{
        peso,
        altura,
        imc,
        clasificacion,
        subirPeso,
        bajarPeso,
        subirAltura,
        bajarAltura,
      }}
    >
      {children}
    </ImcContext.Provider>
  );
}

export function useImc() {
  const contexto = useContext(ImcContext);
  return contexto;
}
