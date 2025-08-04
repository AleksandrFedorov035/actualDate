import Video from './Video';
import withColor from './WithColor';

const ColoredVideo = withColor(Video);

export default function VideoList(props) {
    return props.list.map(item => <ColoredVideo url={item.url} date={item.date} key={item.url} />);
}
