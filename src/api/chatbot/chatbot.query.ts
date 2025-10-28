import {useInfiniteScrollQuery} from '../../hook/query/useInfiniteScrollQuery';
import {getAllMessage} from './chatbot.api';

export const queryGetAllMessage = () => {
  return useInfiniteScrollQuery(
    ['queryGetAllMessage'], // queryKey
    getAllMessage,
  );
};
