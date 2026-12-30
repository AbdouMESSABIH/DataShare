# DataShare — Les six types de tests de performance

Le **Smoke Test** utilise le backend déjà démarré. Pour les **tests 2 à 6**, démarrer le backend une seule fois avec le profil `performance` depuis le dossier `backend/`. Arrêter au préalable toute instance qui occupe le port 8080.

Dans un second terminal, remplacer les exemples de jetons (`MON_TOKEN` ou `token1` à `token10`) par ceux de fichiers de test sans mot de passe, puis lancer la commande k6 choisie.

## 1. Smoke Test

Vérifier que l'application fonctionne avec une charge minimale.

```bash
k6 run -e DOWNLOAD_TOKEN="MON_TOKEN" ~/Projets/DataShare/performance/smoke.js
```

## 2. Average Load Test

Vérifier les performances sous une charge normale.

```bash
./mvnw spring-boot:run -Dspring-boot.run.profiles=performance
```

```bash
k6 run -e DOWNLOAD_TOKENS="token1,token2,token3,token4,token5,token6,token7,token8,token9,token10" ~/Projets/DataShare/performance/average-load.js
```

## 3. Stress Test

Observer le comportement sous une charge supérieure à la normale.

```bash
./mvnw spring-boot:run -Dspring-boot.run.profiles=performance
```

```bash
k6 run -e DOWNLOAD_TOKENS="token1,token2,token3,token4,token5,token6,token7,token8,token9,token10" ~/Projets/DataShare/performance/stress-test.js
```

## 4. Spike Test

Simuler une augmentation brutale du trafic.

```bash
./mvnw spring-boot:run -Dspring-boot.run.profiles=performance
```

```bash
k6 run -e DOWNLOAD_TOKENS="token1,token2,token3,token4,token5,token6,token7,token8,token9,token10" ~/Projets/DataShare/performance/spike-test.js
```

## 5. Soak Test

Vérifier la stabilité de l'application pendant une longue durée.

```bash
./mvnw spring-boot:run -Dspring-boot.run.profiles=performance
```

```bash
k6 run -e DOWNLOAD_TOKENS="token1,token2,token3,token4,token5,token6,token7,token8,token9,token10" ~/Projets/DataShare/performance/soak-test.js
```

## 6. Breakpoint Test

Déterminer la limite de capacité de l'application.

```bash
./mvnw spring-boot:run -Dspring-boot.run.profiles=performance
```

```bash
k6 run -e DOWNLOAD_TOKENS="token1,token2,token3,token4,token5,token6,token7,token8,token9,token10" ~/Projets/DataShare/performance/breakpoint-test.js
```
