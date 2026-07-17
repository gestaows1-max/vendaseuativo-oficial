import React, { createContext, useContext, useState, useEffect } from 'react';
import { AssetOpportunity } from '../types';
import { TeamMember } from '../components/TeamSection';
import siteContentData from '../data/siteContent.json';

export interface HeroStatItem {
  label: string;
  value: string;
  trend?: string;
}

export interface NewsItemEditable {
  id: string;
  title: string;
  subtitle: string;
  sector: string;
  value: string;
  date: string;
  summary: string;
  insight: string;
  source: string;
  featured?: boolean;
}

export interface VideoPitchItem {
  id: string;
  title: string;
  category: string;
  duration: string;
  description: string;
  mp4Url: string;
  posterImage: string;
}

export interface SiteContentState {
  siteLogoUrl: string;
  siteLogoHeight?: number;
  siteName: string;
  siteSubtitle: string;
  heroBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  heroCtaPrimary: string;
  heroCtaSecondary: string;
  whatsappNumber: string;
  contactEmail: string;
  heroStats: HeroStatItem[];
  teamMembers: TeamMember[];
  newsItems: NewsItemEditable[];
  customAssets: AssetOpportunity[];
  videoPitches: VideoPitchItem[];
  updatedAt?: number;
}

const DEFAULT_CONTENT: SiteContentState = siteContentData as SiteContentState;

const LOCAL_STORAGE_KEY = 'ws_ma_visual_cms_v1';

interface VisualEditorContextType {
  isEditorActive: boolean;
  setIsEditorActive: (active: boolean) => void;
  activeEditorTab: string;
  setActiveEditorTab: (tab: string) => void;
  content: SiteContentState;
  updateContent: (newContent: Partial<SiteContentState>) => void;
  resetToDefault: () => void;
  exportContentJson: () => void;
  importContentJson: (jsonString: string) => boolean;
  openEditorForSection: (tabName: 'logo' | 'hero' | 'team' | 'news' | 'assets' | 'videos') => void;
}

const VisualEditorContext = createContext<VisualEditorContextType | undefined>(undefined);

export const VisualEditorProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isEditorActive, setIsEditorActive] = useState<boolean>(false);
  const [activeEditorTab, setActiveEditorTab] = useState<string>('hero');
  const [isInitialLoadDone, setIsInitialLoadDone] = useState<boolean>(false);

  const [content, setContent] = useState<SiteContentState>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);

        // Se o conteúdo embutido (DEFAULT_CONTENT) tiver um updatedAt mais recente
        // ou se a logo embutida for diferente da logo em cache (sinal de que foi alterada no editor e deployada),
        // nós substituímos o cache do navegador para exibir o site atualizado aos clientes e ao próprio administrador.
        const deployedUpdatedAt = DEFAULT_CONTENT.updatedAt || 0;
        const savedUpdatedAt = parsed.updatedAt || 0;
        const logoChanged = DEFAULT_CONTENT.siteLogoUrl && DEFAULT_CONTENT.siteLogoUrl !== parsed.siteLogoUrl;

        if (deployedUpdatedAt > savedUpdatedAt || logoChanged) {
          console.log('🔄 Novo deploy ou alteração de logo detectada! Atualizando cache local para o conteúdo mais recente.');
          try {
            localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(DEFAULT_CONTENT));
          } catch (e) {
            console.warn(e);
          }
          return DEFAULT_CONTENT;
        }

        // Smart merge de customAssets: preserva todas as alterações do usuário feitas no navegador,
        // mas adiciona novos ativos inseridos no código-fonte (como a Mineradora de Ouro) se ainda não estiverem na lista
        let mergedAssets = DEFAULT_CONTENT.customAssets;
        if (Array.isArray(parsed.customAssets)) {
          const userAssetsMap = new Map(parsed.customAssets.map((a: any) => [a.id, a]));
          
          // Mantém a ordem padrão com as versões alteradas pelo usuário
          const updatedDefaults = DEFAULT_CONTENT.customAssets.map((defaultAsset) => {
            return userAssetsMap.has(defaultAsset.id) ? userAssetsMap.get(defaultAsset.id)! : defaultAsset;
          });

          // Inclui quaisquer ativos que o usuário tenha criado manualmente e que não estejam em DEFAULT_CONTENT
          const defaultIds = new Set(DEFAULT_CONTENT.customAssets.map(a => a.id));
          const extraUserAssets = parsed.customAssets.filter((a: any) => !defaultIds.has(a.id));

          mergedAssets = [...updatedDefaults, ...extraUserAssets];
        }

        // Smart merge de videoPitches
        let mergedVideos = DEFAULT_CONTENT.videoPitches;
        if (Array.isArray(parsed.videoPitches)) {
          const userVideosMap = new Map(parsed.videoPitches.map((v: any) => [v.id, v]));
          
          const updatedDefaults = DEFAULT_CONTENT.videoPitches.map((defaultVid) => {
            return userVideosMap.has(defaultVid.id) ? userVideosMap.get(defaultVid.id)! : defaultVid;
          });

          const defaultIds = new Set(DEFAULT_CONTENT.videoPitches.map(v => v.id));
          const extraUserVideos = parsed.videoPitches.filter((v: any) => !defaultIds.has(v.id));

          mergedVideos = [...updatedDefaults, ...extraUserVideos];
        }

        return {
          ...DEFAULT_CONTENT,
          ...parsed,
          customAssets: mergedAssets,
          videoPitches: mergedVideos
        };
      }
    } catch {
      // fallback to defaults
    }
    return DEFAULT_CONTENT;
  });

  // Fetch the latest saved content from the backend server on mount
  useEffect(() => {
    // Se o usuário já tiver dados personalizados salvos localmente no navegador,
    // não sobrescrevemos com o conteúdo do servidor (que pode ser o antigo/padrão).
    // Em vez disso, deixamos que o estado inicial (carregado do localStorage) seja mantido
    // e o segundo useEffect se encarregará de sincronizar esses dados de volta para o servidor.
    const hasLocalData = (() => {
      try {
        return !!localStorage.getItem(LOCAL_STORAGE_KEY);
      } catch {
        return false;
      }
    })();

    if (hasLocalData) {
      console.log('ℹ️ Usando dados personalizados encontrados no localStorage do seu navegador.');
      setIsInitialLoadDone(true);
      return;
    }

    fetch('/api/get-content')
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Failed to load content from server: status ${res.status}`);
        }
        return res.json();
      })
      .then((serverContent) => {
        if (serverContent && typeof serverContent === 'object') {
          setContent(serverContent);
          // Sync to localStorage
          try {
            localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(serverContent));
          } catch (e) {
            console.warn('Falha ao gravar backup no localStorage:', e);
          }
          console.log('✅ Conteúdo do site sincronizado com sucesso a partir do servidor!');
        }
      })
      .catch((err) => {
        console.warn('⚠️ Nota: Rodando sem persistência em disco do servidor (ou conteúdo ainda não salvo). Usando cache local/padrão:', err);
      })
      .finally(() => {
        setIsInitialLoadDone(true);
      });
  }, []);

  useEffect(() => {
    if (!isInitialLoadDone) return;

    const timer = setTimeout(() => {
      // 1. Try to save to localStorage safely
      try {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(content));
      } catch (error: any) {
        console.warn('Falha ao salvar no localStorage (bloqueado em iframes de alguns navegadores):', error);
        if (error?.name === 'QuotaExceededError' || error?.message?.includes('quota') || error?.code === 22) {
          alert('Atenção: O limite de armazenamento do navegador foi atingido (~5MB). Alguma foto ou vídeo carregado diretamente do computador é muito pesado. Para vídeos ou fotos em alta resolução, prefira adicionar através de links da web (YouTube, URL ou MP4 online) para que suas alterações fiquem salvas permanentemente!');
        }
      }

      // 2. Sync with the backend server (always run, even if localStorage threw an error!)
      fetch('/api/save-content', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(content),
      })
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        return res.json();
      })
      .then((data) => {
        if (data.success) {
          console.log('✅ Alterações persistidas no servidor com sucesso (src/data/siteContent.json)!');
        } else {
          console.error('❌ Falha ao persistir alterações no servidor:', data.error);
        }
      })
      .catch((err) => {
        console.warn('⚠️ Nota: Não foi possível salvar no servidor (comum se rodando fora de ambiente de desenvolvimento ou estático):', err);
      });

    }, 400);

    return () => clearTimeout(timer);
  }, [content, isInitialLoadDone]);

  const updateContent = (newContent: Partial<SiteContentState>) => {
    setContent((prev) => ({
      ...prev,
      ...newContent
    }));
  };

  const resetToDefault = () => {
    if (window.confirm('Tem certeza que deseja restaurar todos os textos, fotos e notícias para o padrão original da WS Consultant?')) {
      setContent(DEFAULT_CONTENT);
      try {
        localStorage.removeItem(LOCAL_STORAGE_KEY);
      } catch (e) {
        console.warn('Falha ao limpar localStorage:', e);
      }
    }
  };

  const exportContentJson = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(content, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `ws-consultant-conteudo-${new Date().toISOString().slice(0,10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const importContentJson = (jsonString: string): boolean => {
    try {
      const parsed = JSON.parse(jsonString);
      if (parsed && typeof parsed === 'object') {
        setContent((prev) => ({
          ...prev,
          ...parsed
        }));
        return true;
      }
    } catch {
      // invalid json
    }
    return false;
  };

  const openEditorForSection = (tabName: 'logo' | 'hero' | 'team' | 'news' | 'assets' | 'videos') => {
    setActiveEditorTab(tabName);
    setIsEditorActive(true);
  };

  return (
    <VisualEditorContext.Provider
      value={{
        isEditorActive,
        setIsEditorActive,
        activeEditorTab,
        setActiveEditorTab,
        content,
        updateContent,
        resetToDefault,
        exportContentJson,
        importContentJson,
        openEditorForSection
      }}
    >
      {children}
    </VisualEditorContext.Provider>
  );
};

export const useVisualEditor = () => {
  const context = useContext(VisualEditorContext);
  if (!context) {
    throw new Error('useVisualEditor deve ser usado dentro de um VisualEditorProvider');
  }
  return context;
};
