import { useState } from 'react';
import { getDateOptions, isValidDateValue, TIME_SLOTS } from '../utils/scheduledOrders';
import type { DateOption } from '../utils/scheduledOrders';
import './SchedulePicker.css';

interface SchedulePickerProps {
  date?: string;
  onDateChange?: (value: string) => void;
  slot?: string;
  onSlotChange?: (slot: string) => void;
}

const SchedulePicker = (props: SchedulePickerProps) => {
  const initialDate = props.date !== undefined && isValidDateValue(props.date) ? props.date : 'اليوم';
  const [internalDate, setInternalDate] = useState(initialDate);
  const initialSlot = props.slot !== undefined && TIME_SLOTS.includes(props.slot) ? props.slot : TIME_SLOTS[0];
  const [internalSlot, setInternalSlot] = useState(initialSlot);

  // لما الأب يبعت قيمة متحكم فيها، اللي ظاهر مضلّل هو قيمته بالظبط على طول
  const date = props.date !== undefined && isValidDateValue(props.date) ? props.date : internalDate;
  const slot = props.slot !== undefined && TIME_SLOTS.includes(props.slot) ? props.slot : internalSlot;

  const handleDateChange = (value: string) => {
    setInternalDate(value);
    if (props.onDateChange) {
      props.onDateChange(value);
    }
  };

  const handleSlotChange = (value: string) => {
    setInternalSlot(value);
    if (props.onSlotChange) {
      props.onSlotChange(value);
    }
  };

  const dateOptions: DateOption[] = getDateOptions();

  return (
    <div className="schedule-picker">
      <div className="schedule-picker-group">
        <p className="schedule-picker-label">اختر التاريخ</p>
        <div className="schedule-picker-options">
          {dateOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              className={`schedule-picker-option ${date === option.value ? 'schedule-picker-option-selected' : ''}`}
              onClick={() => handleDateChange(option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>
      <div className="schedule-picker-group">
        <p className="schedule-picker-label">اختر الوقت</p>
        <div className="schedule-picker-options">
          {TIME_SLOTS.map((option) => (
            <button
              key={option}
              type="button"
              className={`schedule-picker-option ${slot === option ? 'schedule-picker-option-selected' : ''}`}
              onClick={() => handleSlotChange(option)}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SchedulePicker;
