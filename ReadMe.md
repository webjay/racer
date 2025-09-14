# racer

## Preheat 🏎️

    nvm use
    npm install

## Start 🏁

    npm start

## App Store

- bump `expo.version` in `app.json`.

### Ship it

    eas metadata:push
    npx eas build --auto-submit
    npm run deploy

## Android emulator

    emulator -list-avds
    emulator -avd <avd_name>
