# Documentación — Actualización de precios (Servinorte)

## Propósito del proyecto
Este proyecto nace para **construir una herramienta interna** que permita a Servinorte realizar **actualizaciones de precios** del servicio de transporte que tiene contratado con sus clientes, con foco en:

- **Seguimiento y monitoreo** del proceso de actualización (qué se actualizó, cuándo, con qué insumos y resultados).
- **Cálculos exactos, consistentes y más rápidos** (reduciendo error manual y tiempos de cierre).
- **Trazabilidad**: poder auditar de dónde sale cada valor (variables, fuentes, periodo, fórmulas, anexos).

## Alcance inicial (primera fase)
Se iniciará con el cliente más grande: **Mansfield**.

Mansfield tiene **diferentes tipos de servicios** contratados y **cada servicio se actualiza con un cálculo distinto**, llamado internamente **“fórmula polinómica”**.

La intención es **modelar y automatizar** estos cálculos por servicio, empezando por los insumos/plantillas actuales, y luego extender el mismo enfoque al resto de clientes.

## Insumos actuales en esta carpeta
En `documentacion/` se almacenan los archivos base usados hoy para calcular actualizaciones.

- **`1 - SERVINORTE - POLINOMICA - TRANSPORTE CONVENCIONAL - NOVIEMBRE 2025.xlsx`**
  - Plantilla/archivo de cálculo para la **actualización de precio** de los **vehículos** prestados a Mansfield en el servicio de **Transporte Convencional**.
  - Se usa como referencia para entender:
    - Variables de entrada (índices, periodos, consumos, componentes, etc.).
    - Estructura del cálculo (fórmula polinómica) y resultados esperados.
    - Reglas por tipo de vehículo (si aplican).
  - **Salida final operativa**: en la hoja `Polinomica` se consolida un **“Resumen de Precios Actualizados”** (desde ~fila 220) con valores por mes para:
    - **Vuelta**
    - **Km recorrido**

- **`2 - Formula Polinomica -  REFRIGERIOS Y SNACKS al 30-11-2025.docx`**
  - Documento de cálculo/soporte para **viandas/refrigerios y snacks** asociados al servicio de Mansfield.
  - Se usará como base para definir:
    - Qué conceptos se cobran/actualizan.
    - Qué variables disparan la actualización (periodo, cantidades, índices, etc.).
    - Cómo se documenta el resultado y cómo se presenta al cliente.

- **`2 - REFRIGERIOS Y SNACKS - POLINOMICA - NOVIEMBRE 2025.xlsx`**
  - Archivo de cálculo para la **actualización de precios** de **Refrigerios (viandas)** y **Snacks** asociados al servicio de Mansfield.
  - A diferencia del Transporte Convencional, **usa otros valores/variables** para el cálculo.
  - La hoja `POLINOMICA` contiene el cuadro de índices y la sección **“ACTUALIZACION DE PRECIOS”**, donde se obtienen los **precios actualizados** por mes para:
    - **REFRIGERIOS**
    - **SNACKS**

## Qué se espera automatizar (visión)
La herramienta debería permitir, por cliente/servicio:

- Definir **servicios** y sus **reglas de cálculo** (fórmulas polinómicas parametrizables).
- Cargar/registrar **insumos** por periodo (ej. índices, parámetros, cantidades, anexos).
- Ejecutar el cálculo y producir:
  - **Resultado final** (nuevo precio / factor de actualización / delta).
  - **Desglose** por componente (para explicación y auditoría).
- Mantener historial:
  - Versiones del cálculo por periodo.
  - Aprobaciones/observaciones.
  - Evidencias (archivos soporte).

## Definiciones confirmadas (lo que ya sabemos)
- **Periodicidad**: la actualización se realiza **mensualmente**.
- **Fuentes de índices/variables**:
  - La mayoría provienen de **fuentes oficiales descargables de Internet**.
  - **UTA-CETTOL**: se obtiene **solicitándolo al gremio** (no es descarga directa).
- **Cómo se calcula el servicio (Transporte Convencional)**: el cálculo se realiza por **vuelta completa** y **kilómetros (km)**.
- **Redondeos**: **no hay redondeos** en los resultados.
- **Base de cálculo**: la base acordada para el cálculo (acumulados/índices) es **Julio 2025**.

## Proceso actual (hoy)
- **Responsable del cálculo**: Servinorte (vos) genera el cálculo en Excel.
- **Control/validación**: el cálculo final lo **controla el personal de Mansfield**.
- **Entrega**:
  - Se envía un **resumen en Word** con el cierre **mensual**, incluyendo información de los **últimos 3 meses** para facilitar el seguimiento.
  - Se envía también el **Excel** con el que se realizó el cálculo, como soporte/explicación.
  - Hoy no hay confirmación explícita de si Mansfield reutiliza el mismo Excel; usualmente responden que “los valores son correctos”.
 - **Aprobación**: se considera aprobado por **correo**. Se desea que la aplicación **guarde la evidencia** (correo/adjuntos o referencia verificable).
   - La evidencia requerida es el **correo completo** (no solo metadata).
   - La respuesta típica de aprobación es: **“los valores son correctos”** (o equivalente).
 - **Archivado**: actualmente los entregables se guardan en una carpeta en **Drive**; se desea que la aplicación también **guarde/versione** las **versiones enviadas** (Word + Excel) junto con la evidencia del correo.

## Propuesta de organización en Drive (recomendada)
Crear un directorio raíz nuevo (ejemplo):

- `SERVINORTE/Actualizaciones_Precios/`
  - `Mansfield/`
    - `Transporte_Convencional/`
      - `2025/`
        - `2025-11/`
          - `Entregables/`
            - `Resumen_Mansfield_TransporteConvencional_2025-11.docx`
            - `Calculo_Mansfield_TransporteConvencional_2025-11.xlsx`
          - `Evidencia_Aprobacion/`
            - `Aprobacion_Mansfield_TransporteConvencional_2025-11.msg`
            - `adjuntos/` (si aplica)
          - `Metadata/`
            - `manifest.json` (datos básicos: periodo, fechas, remitentes, asunto, links)
    - `Refrigerios_Snacks/`
      - `2025/`
        - `2025-11/`
          - `Entregables/`
          - `Evidencia_Aprobacion/`
          - `Metadata/`

Notas:
- La carpeta por **periodo** con formato `YYYY-MM` facilita búsquedas y automatizaciones.
- `Entregables/` contiene **las versiones enviadas** (Word + Excel).
- `Evidencia_Aprobacion/` guarda el correo completo como **`.msg`** (requerimiento confirmado).
- `manifest.json` permite trazabilidad sin depender del nombre del archivo (opcional pero muy útil).

## Convenciones (propuesta)
- Mantener los insumos “de origen” (Excel/Word) sin alterar y usar la herramienta para:
  - extraer estructura,
  - validar resultados,
  - y finalmente reemplazar el cálculo manual.

## Próximo paso sugerido
1. Aclarar el proceso real de actualización (periodicidad, fuentes, aprobaciones).
2. Identificar entradas y salidas exactas de cada archivo (qué se captura y qué se entrega).
3. Definir un “mínimo viable” para Mansfield: Transporte Convencional + Viandas/Snacks.

---

## Preguntas clave (para confirmar entendimiento)
1. **Contenido del Word**: ¿qué debe incluir sí o sí el resumen mensual (tablas por vehículo, $/vuelta, $/km, **variaciones mes a mes**, notas de índices usados)?
2. **Evidencia de aprobación (técnico)**: ¿usan **Gmail** o **Outlook/Exchange**? (para definir cómo capturar/guardar el correo completo como `.eml`/`.msg` y adjuntos).
3. **Servicios siguientes**: además de Transporte Convencional y Viandas/Snacks, ¿cuáles son los otros servicios de Mansfield que siguen en prioridad?

