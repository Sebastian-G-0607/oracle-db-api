const getEstadisticasByCentroAndEscuela = `
WITH ExamenTeorico AS (
    SELECT 
        ept.Evaluacion_Id,
        (SUM(CASE WHEN ept.Respuesta = pt.RespuestaCorrecta THEN 1 ELSE 0 END) * 100.0) / COUNT(ept.Id) AS Nota_Teorica
    FROM proyecto_schema.EvaluacionPTeoricas ept
    JOIN proyecto_schema.PreguntaTeorica pt ON ept.PreguntaTeorica_Id = pt.Id
    GROUP BY ept.Evaluacion_Id
),
ExamenPractico AS (
    SELECT 
        epp.Evaluacion_Id,
        SUM(epp.Nota) AS Nota_Practica
    FROM proyecto_schema.EvaluacionPPracticas epp
    GROUP BY epp.Evaluacion_Id
),
ResumenEvaluaciones AS (
    SELECT 
        e.Id AS Evaluacion_Id,
        e.Centro_Id,
        e.Escuela_Id,
        COALESCE(t.Nota_Teorica, 0) AS Nota_Teorica,
        COALESCE(p.Nota_Practica, 0) AS Nota_Practica,
        CASE 
            WHEN COALESCE(t.Nota_Teorica, 0) >= 70 AND COALESCE(p.Nota_Practica, 0) >= 70 THEN 1 
            ELSE 0 
        END AS Aprobado
    FROM proyecto_schema.Evaluacion e
    LEFT JOIN ExamenTeorico t ON e.Id = t.Evaluacion_Id
    LEFT JOIN ExamenPractico p ON e.Id = p.Evaluacion_Id
    WHERE e.Centro_Id = :centroId
      AND e.Escuela_Id = :escuelaId
)
SELECT 
    c.Nombre AS Centro_Evaluacion,
    esc.Nombre AS Escuela_Manejo,
    COUNT(re.Evaluacion_Id) AS Total_Examenes,
    ROUND(AVG(re.Nota_Teorica), 2) AS Promedio_Examen_Teorico,
    ROUND(AVG(re.Nota_Practica), 2) AS Promedio_Examen_Practico,
    SUM(re.Aprobado) AS Total_Aprobados
FROM ResumenEvaluaciones re
JOIN proyecto_schema.Centro c ON re.Centro_Id = c.Id
JOIN proyecto_schema.Escuela esc ON re.Escuela_Id = esc.Id
GROUP BY c.Nombre, esc.Nombre
`;

const getRankingEvaluaciones = `
WITH ExamenTeorico AS (
    SELECT 
        ept.Evaluacion_Id,
        (SUM(CASE WHEN ept.Respuesta = pt.RespuestaCorrecta THEN 1 ELSE 0 END) * 100.0) / COUNT(ept.Id) AS Nota_Teorica
    FROM proyecto_schema.EvaluacionPTeoricas ept
    JOIN proyecto_schema.PreguntaTeorica pt ON ept.PreguntaTeorica_Id = pt.Id
    GROUP BY ept.Evaluacion_Id
),
ExamenPractico AS (
    SELECT 
        epp.Evaluacion_Id,
        SUM(epp.Nota) AS Nota_Practica
    FROM proyecto_schema.EvaluacionPPracticas epp
    GROUP BY epp.Evaluacion_Id
),
CalculoPonderado AS (
    SELECT 
        r.NombreCompleto AS Candidato,
        r.TipoLicencia AS Licencia,
        COALESCE(t.Nota_Teorica, 0) AS Nota_Teorica,
        COALESCE(p.Nota_Practica, 0) AS Nota_Practica,
        (COALESCE(t.Nota_Teorica, 0) * 0.5) + (COALESCE(p.Nota_Practica, 0) * 0.5) AS Nota_Final
    FROM proyecto_schema.Evaluacion e
    JOIN proyecto_schema.Registro r ON e.Registro_Id = r.Id
    LEFT JOIN ExamenTeorico t ON e.Id = t.Evaluacion_Id
    LEFT JOIN ExamenPractico p ON e.Id = p.Evaluacion_Id
)
SELECT 
    Candidato,
    Licencia,
    ROUND(Nota_Teorica, 2) AS Punteo_Teorico,
    ROUND(Nota_Practica, 2) AS Punteo_Practico,
    ROUND(Nota_Final, 2) AS Calificacion_Ponderada
FROM CalculoPonderado
ORDER BY Calificacion_Ponderada DESC
FETCH FIRST 10 ROWS ONLY
`;

const getPreguntaMenoresAciertos = `
WITH EstadisticasPreguntas AS (
    SELECT 
        pt.Id,
        pt.PreguntaTexto,
        COUNT(ept.Id) AS Total_Respuestas,
        SUM(CASE WHEN ept.Respuesta = pt.RespuestaCorrecta THEN 1 ELSE 0 END) AS Aciertos
    FROM proyecto_schema.PreguntaTeorica pt
    JOIN proyecto_schema.EvaluacionPTeoricas ept ON pt.Id = ept.PreguntaTeorica_Id
    GROUP BY pt.Id, pt.PreguntaTexto
)
SELECT 
    PreguntaTexto AS Pregunta_Critica,
    Total_Respuestas,
    Aciertos,
    ROUND((Aciertos * 100.0) / NULLIF(Total_Respuestas, 0), 2) AS Porcentaje_Aciertos
FROM EstadisticasPreguntas
ORDER BY Porcentaje_Aciertos ASC
FETCH FIRST 1 ROWS ONLY
`;

module.exports = {
    getEstadisticasByCentroAndEscuela,
    getRankingEvaluaciones,
    getPreguntaMenoresAciertos,
};
