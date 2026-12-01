import { Calendar as BigCalendar, dayjsLocalizer } from "react-big-calendar";
import "react-big-calendar/lib/css/react-big-calendar.css";
import dayjs from "dayjs";

const localizer = dayjsLocalizer(dayjs);

function Calendar() {
    return (
        <div style={{ height: "80vh", paddingTop: 70}}>
            <BigCalendar
                localizer={localizer}
                events={[]}
                defaultView="week"
                views={["month", "week", "day", "agenda"]}
            />
        </div>
    )
}

export default Calendar
