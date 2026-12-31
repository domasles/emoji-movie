import { EmojiMovieGame } from './components/game/EmojiMovieGame';
import { APP_SETTINGS } from './config/appSettings';
import { MOVIES } from './config/movies';

export function App() {
  return <EmojiMovieGame items={MOVIES} settings={APP_SETTINGS} />;
}

export default App;
