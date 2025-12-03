import moment, { Moment } from "moment";
import "moment/locale/fa";
import {
  FaCloudMoon,
  FaDoorClosed,
  FaDoorOpen,
  FaWindowClose,
} from "react-icons/fa";
import { IconType } from "react-icons";
import { deburr } from "lodash";

interface StoreStatus {
  message: string;
  code: string;
  color: string;
  icon: IconType;
}

interface CafeSchedule {
  id: string;
  cafe_id: string;
  day_index: string;
  day_en: string;
  day: string;
  open: string;
  close: string;
}

function normalizeString(str: string) {
  return deburr(str)
    .replace(/[\s\u200C\u200B\u200D\u200E\u200F\u202A-\u202E\uFEFF]/g, "")
    .toLowerCase();
}

const daysMap = {
  یکشنبه: 0,
  دوشنبه: 1,
  سه‌شنبه: 2,
  چهارشنبه: 3,
  پنجشنبه: 4,
  جمعه: 5,
  شنبه: 6,
};

const useHoursStatus = () => {
  const checkStoreStatus = (schedule: CafeSchedule[]): StoreStatus => {
    moment.locale("en");

    const currentTime: Moment = moment();

    const currentDay: string = currentTime.format("dddd");

    const todaySchedule = schedule.find((day) => {
      return normalizeString(day.day_en) === normalizeString(currentDay);
    });

    if (!todaySchedule) {
      return {
        message: "وضعیت نامشخص",
        code: "null",
        color: "gray",
        icon: FaWindowClose,
      };
    }

    const opening: Moment = moment(todaySchedule.open, "HH:mm");

    const closing: Moment = moment(todaySchedule.close, "HH:mm");

    const openHours: boolean = currentTime.isBetween(
      opening,
      closing.clone().subtract(29, "minutes"),
    );

    const closeSoon: boolean = currentTime.isBetween(
      closing.clone().subtract(31, "minutes"),
      closing,
    );

    switch (true) {
      case openHours:
        return {
          message: "الان باز است",
          code: "open",
          color: "green",
          icon: FaDoorOpen,
        };

      case closeSoon:
        return {
          message: "زودی بسته می‌شود",
          code: "closing-soon",
          color: "orange",
          icon: FaCloudMoon,
        };

      default:
        return {
          message: "بسته است",
          code: "closed",
          color: "red",
          icon: FaDoorClosed,
        };
    }
  };

  const getStoreStatus = (schedule: CafeSchedule[]) => {
    return checkStoreStatus(schedule);
  };

  return { getStoreStatus };
};

export default useHoursStatus;
