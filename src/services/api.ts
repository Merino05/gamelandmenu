import { CONSOLES, GAMES, STORAGE_OPTIONS } from '@/data/mockData';
import {
  ConsoleId,
  ConsoleModel,
  CustomerSession,
  GameItem,
  OrderConfirmation,
  OrderSubmissionPayload,
  StorageOption,
} from '@/types/shop';

/**
 * Django REST Framework Integration Layer
 * -------------------------------------
 * To connect to your live Django backend:
 * 1. Set VITE_API_BASE_URL in .env (e.g., http://192.168.1.50:8000/api for local shop LAN)
 * 2. Set VITE_USE_MOCK_API=false
 *
 * Expected Django endpoints:
 * - POST   /api/customers/check-in/   -> { username, phone }
 * - GET    /api/consoles/             -> ConsoleModel[]
 * - GET    /api/storage-options/      -> StorageOption[]
 * - GET    /api/games/?console=ps5    -> GameItem[]
 * - POST   /api/orders/               -> OrderConfirmation
 */

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api';
const USE_MOCK_API = import.meta.env.VITE_USE_MOCK_API !== 'false';

async function djangoRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => 'Server error');
    throw new Error(`API ${response.status}: ${errorText}`);
  }

  return response.json() as Promise<T>;
}

export async function loginCustomer(
  username: string,
  phone: string
): Promise<CustomerSession> {
  if (USE_MOCK_API) {
    const session: CustomerSession = {
      username: username.trim(),
      phone: phone.trim(),
      loggedInAt: new Date().toISOString(),
    };
    localStorage.setItem('gameland_customer', JSON.stringify(session));
    return session;
  }

  return djangoRequest<CustomerSession>('/customers/check-in/', {
    method: 'POST',
    body: JSON.stringify({ username: username.trim(), phone: phone.trim() }),
  });
}

export async function fetchConsoles(): Promise<ConsoleModel[]> {
  if (USE_MOCK_API) {
    return CONSOLES;
  }
  return djangoRequest<ConsoleModel[]>('/consoles/');
}

export async function fetchStorageOptions(): Promise<StorageOption[]> {
  if (USE_MOCK_API) {
    return STORAGE_OPTIONS;
  }
  return djangoRequest<StorageOption[]>('/storage-options/');
}

export async function fetchGames(consoleId?: ConsoleId): Promise<GameItem[]> {
  if (USE_MOCK_API) {
    if (!consoleId) return GAMES;
    return GAMES.filter((game) => game.consoles.includes(consoleId));
  }
  const query = consoleId ? `?console=${encodeURIComponent(consoleId)}` : '';
  return djangoRequest<GameItem[]>(`/games/${query}`);
}

export async function submitOrderToCashier(
  payload: OrderSubmissionPayload
): Promise<OrderConfirmation> {
  if (USE_MOCK_API) {
    await new Promise((resolve) => setTimeout(resolve, 750));
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const queueNumber = Math.floor(12 + Math.random() * 35);
    const estimatedMinutes = Math.max(
      15,
      Math.round(payload.totalSizeGb * (payload.storageType === 'console' ? 0.35 : 0.45))
    );

    const confirmation: OrderConfirmation = {
      orderCode: `GL-${randomNum}`,
      queueNumber,
      status: 'pending_cashier',
      createdAt: new Date().toISOString(),
      estimatedMinutes,
      payload,
    };

    const existingRaw = localStorage.getItem('gameland_recent_orders');
    const existing: OrderConfirmation[] = existingRaw ? JSON.parse(existingRaw) : [];
    localStorage.setItem(
      'gameland_recent_orders',
      JSON.stringify([confirmation, ...existing].slice(0, 10))
    );

    return confirmation;
  }

  return djangoRequest<OrderConfirmation>('/orders/', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}
