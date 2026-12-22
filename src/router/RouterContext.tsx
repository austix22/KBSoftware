import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { soundEngine } from '../utils/soundEngine';

export type PageRoute = 'home' | 'services' | 'android' | 'projects';

interface RouterContextValue {
  route: PageRoute;
  navigate: (next: PageRoute) => void;
  isContactOpen: boolean;
  openContact: () => void;
  closeContact: () => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

function isContactHash(): boolean {
  if (typeof window === 'undefined') return false;
  const raw = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  return raw === 'contact' || raw === 'contacto';
}

function parseRouteFromHash(): PageRoute {
  if (typeof window === 'undefined') return 'home';
  const raw = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (raw === 'services' || raw === 'servicios' || raw === 'arquitectura') {
    return 'services';
  }
  if (raw === 'android') {
    return 'android';
  }
  if (raw === 'projects' || raw === 'proyectos') {
    return 'projects';
  }
  return 'home';
}

export function routeToHash(route: PageRoute): string {
  return route === 'home' ? '#/' : `#/${route}`;
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [route, setRoute] = useState<PageRoute>(parseRouteFromHash);
  const [isContactOpen, setIsContactOpen] = useState<boolean>(isContactHash);

  useEffect(() => {
    const onHashChange = () => {
      if (isContactHash()) {
        setIsContactOpen(true);
        return;
      }
      setIsContactOpen(false);
      setRoute(parseRouteFromHash());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((next: PageRoute) => {
    soundEngine.playClick();
    setIsContactOpen(false);
    const targetHash = routeToHash(next);
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openContact = useCallback(() => {
    soundEngine.playClick();
    setIsContactOpen(true);
  }, []);

  const closeContact = useCallback(() => {
    soundEngine.playClick();
    setIsContactOpen(false);
    if (isContactHash()) {
      window.location.hash = routeToHash(route);
    }
  }, [route]);

  return (
    <RouterContext.Provider
      value={{ route, navigate, isContactOpen, openContact, closeContact }}
    >
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used inside RouterProvider');
  }
  return ctx;
}
