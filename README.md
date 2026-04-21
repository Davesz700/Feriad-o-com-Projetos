# Projeto Warzone Tracker - Padrões de Projeto

Sistema de rastreamento de zonas de guerra usando TypeScript, implementando múltiplos padrões de projeto.

## Padrões Implementados

### 1. **Factory**
- **Uso:** Métodos estáticos como `Warzone.createWarzone()`, `Adapter.createAdapter()`.
- **Propósito:** Centralizar criação de objetos.

### 2. **Adapter**
- **Uso:** `BeiruteTrackerAdapter`, `TehranTrackerAdapter`, etc.
- **Propósito:** Adaptar trackers com interfaces diferentes para `WarzoneTracker.trackZone()`.

### 3. **Proxy**
- **Uso:** `ServerProxy` controla acesso ao `Server`, gerencia subscribers.
- **Propósito:** Controle de acesso e notificações via Observer.

### 4. **Singleton**
- **Uso:** `Server.getInstance()`.
- **Propósito:** Garantir uma única instância do servidor.

### 5. **Observer**
- **Uso:** `WarzoneObserver.update()`, `ServerProxy.subscribe()`.
- **Propósito:** Notificar clientes sobre mudanças em zonas.

### 6. **Facade**
- **Uso:** `ServerProxy` como interface simplificada para o sistema.
- **Propósito:** Unificar acesso a criação, rastreamento e gerenciamento.

### 7. **Decorator**
- **Uso:** `LoggingWarzoneTracker`, `CachingWarzoneTracker`.
- **Propósito:** Adicionar logging/caching dinamicamente aos trackers.

## Como Usar

```typescript
const facade = new ServerProxy();
facade.addWarzone("Beirute", adapter);  // Sem decorators
facade.addWarzone("Tehran", adapter, [LoggingWarzoneTracker]);  // Com logging
facade.trackAllZones();
```

## Estrutura
- `client.ts`: Uso do sistema.
- `Proxy/Proxy.ts`: Facade/Proxy.
- `Singleton/Server.ts`: Singleton.
- `Adapters/`: Adaptadores.
- `Decorator/`: Decorators.
- `TrackZonesAPIs/`: Trackers concretos.
