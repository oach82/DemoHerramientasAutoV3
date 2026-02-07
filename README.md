WebdriverIO E2E Demo – Login Automation

Este proyecto corresponde a un ejercicio de automatización E2E con WebdriverIO, ejecutado localmente, sobre la siguiente aplicación web:

🔗 URL bajo prueba
https://the-internet.herokuapp.com/login

El objetivo es automatizar el flujo de login utilizando WebdriverIO + Mocha, como parte de un ejercicio evaluativo de herramientas de automatización.

🧰 Tecnologías utilizadas

Node.js
npm
WebdriverIO
Mocha
Chrome
JavaScript

📋 Requisitos previos

Antes de comenzar, asegúrate de tener instalado:

Node.js (versión LTS recomendada)
Verificar instalación:

node -v
npm -v

Crear el proyecto Node.js
npm init -y

2️⃣ Instalar WebdriverIO y CLI
npm install --save-dev webdriverio @wdio/cli
npm install node-fetch@2

⚙️ Configuración de WebdriverIO

Ejecuta el asistente de configuración:

npx wdio config


Durante el wizard, responde exactamente lo siguiente:

    ✔ A project named "demoherramientasautov3"correct? Yes
    ✔ What type of testing would you like to do? E2E Testing - of Web or Mobile Applications
    ✔ Where is your automation backend located? On my local machine
    ✔ Which environment you would like to automate? Web - web applications in the browser
    ✔ With which browser should we start? Chrome
    ✔ Which framework do you want to use? Mocha (https://mochajs.org/)
    ✔ Do you want to use Typescript to write tests? No
    ✔ Do you want WebdriverIO to autogenerate some test files? No
    ✔ Which reporter do you want to use? spec
    ✔ Do you want to add a plugin to your test setup?
    ✔ Would you like to include Visual Testing to your setup? For more information see https://webdriver.io/docs/visual-testing! No
    ✔ Do you want to add a service to your test setup?
    ? Do you want me to run `npm install` (Y/n) y

Esto generará el archivo principal de configuración:

wdio.conf.js
🛠️ Ajuste requerido en wdio.conf.js

Verifica que la propiedad specs apunte correctamente a los tests:

specs: ['./test/specs/**/*.js'],

▶️ Ejecución de las pruebas

 Casos UI

    npx wdio run wdio.conf.js --spec test/specs/ui/*.js

 Casos API

    npx wdio run wdio.conf.js --spec test/specs/api/*.js

 Todos Los Casos 

    npx wdio run wdio.conf.js