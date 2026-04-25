import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '@/app/hooks'
import { fetchAllGithubData, setUsername, resetState } from '@/features/github/githubSlice'
import {
  selectUser,
  selectUserStatus,
  selectReposStatus,
  selectError,
} from '@/features/github/githubSelectors'

export function useGithubData(username: string) {
  const dispatch = useAppDispatch()
  const user = useAppSelector(selectUser)
  const userStatus = useAppSelector(selectUserStatus)
  const reposStatus = useAppSelector(selectReposStatus)
  const error = useAppSelector(selectError)

  const isLoading = userStatus === 'loading' || reposStatus === 'loading'
  const isSuccess = userStatus === 'succeeded' && reposStatus === 'succeeded'
  const isError = userStatus === 'failed' || reposStatus === 'failed'

  useEffect(() => {
    if (!username) return
    dispatch(resetState())
    dispatch(setUsername(username))
    dispatch(fetchAllGithubData(username))
  }, [username, dispatch])

  return { user, isLoading, isSuccess, isError, error }
}
