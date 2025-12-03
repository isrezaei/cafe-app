import { create } from "zustand";
import store from "store2";

const getStorage = (payload: Store) => {
  return store.get(`/cafe/${payload.id}`);
};
const setStorage = (payload: Store) => {
  return store.set(`/cafe/${payload.id}`, payload);
};

type PKeys = "features" | "vibes" | "bestFor";

type Properties = {
  id: string;
  cafe_id: string;
  is_active: boolean;
  max_score: number;
  min_score: number;
  features: {
    id: string;
    icon: string;
    name: string;
  };
  vibes: {
    id: string;
    icon: string;
    name: string;
  };
  bestFor: {
    id: string;
    icon: string;
    name: string;
  };
};

type Store = {
  id: string | null;
  features: Properties[];
  vibes: Properties[];
  bestFor: Properties[];
};

type Action = {
  setDefaults: (payload: any) => void;
  updateProperty: (payload: {
    propertyKey: PKeys;
    propertyId: string;
    is_active: boolean;
  }) => void;
};

const useFixedInformation = create<Store & Action>((set, get, store) => ({
  id: null,
  features: [],
  vibes: [],
  bestFor: [],

  setDefaults: (payload) =>
    set(() => {
      if (!getStorage(payload)) {
        console.log("test");

        setStorage(payload);
        return {
          ...payload,
        };
      }

      return {
        ...getStorage(payload),
      };
    }),

  updateProperty: ({ propertyKey, propertyId, is_active }) =>
    set((state) => {
      const property = get()[propertyKey]; // گرفتن آرایه فعلی
      const index = property.findIndex((item) => item.id === propertyId); // پیدا کردن ایندکس آبجکت

      if (index !== -1) {
        property[index] = {
          ...property[index],
          is_active,
        };
      }

      setStorage({
        ...state,
        [propertyKey]: [...property],
      });

      return {
        ...state,
        [propertyKey]: [...property],
      };
    }),
}));

export default useFixedInformation;
