import type { StorageAdapter } from './StorageAdapter'


export class LocalStorageAdapter implements StorageAdapter {
get(key: string) { try { return localStorage.getItem(key) } catch { return null } }
set(key: string, value: string) { try { localStorage.setItem(key, value) } catch {} }
remove(key: string) { try { localStorage.removeItem(key) } catch {} }
}