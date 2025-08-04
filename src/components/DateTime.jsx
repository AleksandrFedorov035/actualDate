import moment from 'moment';

export default function DateTime(props) {
    const date = moment(props.date);
    const now = moment();
    const diff = now.diff(date);

    if (diff < 60 * 60 * 1000) {
        return (
            <p className="date">{Math.floor(diff / (60 * 1000))} минут назад</p>
        )
    } else if (diff < 24 * 60 * 60 * 1000) {
        return (
            <p className="date">{Math.floor(diff / (60 * 60 * 1000))} часов назад</p>
        )
    } else {
        return (
            <p className="date">{Math.floor(diff / (24 * 60 * 60 * 1000))} дней назад</p>
        )
    }
}
