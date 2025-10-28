import {useSelector} from 'react-redux';
import {getTokenState} from '../redux/slide/app.slice';

const useAppNavigation = () => {
  const cookies = useSelector(getTokenState);
  return {
    cookies,
  };
};

export default useAppNavigation;
