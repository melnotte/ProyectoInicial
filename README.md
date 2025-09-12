# ProyectoInicial
Code along con ONE + Alura de la formación de "Lógica de programación: explorar funciones y listas".


```mermaid
graph TD
    subgraph aiven_io ["Aiven.io<br>Proveedor de DBaaS<br>en la Nube<br>"]
        A1["1. Crear un Servicio<br>de MySQL"] --> A2{"2. Obtener Credenciales<br>de Conexión"};
    end

    A2 -- "Host, Puerto, Usuario,<br>Contraseña" --> B2;

    subgraph dbeaver ["DBeaver<br>Cliente/Interfaz<br>Gráfica Local"]
        B1["3. Iniciar Asistente de<br>Nueva Conexión"] --> B2["4. Ingresar Credenciales<br>de Aiven"];
        B2 --> B3("5. Probar y Establecer<br>Conexión Segura");
        B3 --> B4[/6. Administrar la Base de<br>Datos Remota con SQL/];
    end

    style aiven_io fill:#FF7F00,stroke:#333,stroke-width:2px,color:#fff
    style dbeaver fill:#3A6594,stroke:#333,stroke-width:2px,color:#fff
```
