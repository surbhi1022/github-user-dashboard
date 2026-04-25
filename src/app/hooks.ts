import { useDispatch, useSelector } from 'react-redux'
import type { RootState, AppDispatch } from './store'

// Always use these typed hooks instead of raw useDispatch / useSelector
export const useAppDispatch = () => useDispatch<AppDispatch>()
export const useAppSelector = <T>(selector: (state: RootState) => T): T =>
  useSelector<RootState, T>(selector)
