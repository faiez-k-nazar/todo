import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import {
	Container,
	Box,
	Typography,
	TextField,
	Button,
	MenuItem,
	Tabs,
	Tab,
	Divider,
	List,
	ListItem,
	ListItemText,
	IconButton,
	Checkbox,
	Stack,
	Paper
} from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import { addTodo, toggleTodo, deleteTodo, selectCounts, selectGroupedByCategory } from './todosSlice'

const categories = ['Work', 'Personal', 'Shopping', 'Other']

const schema = z.object({
	text: z.string().min(1, 'Please enter a todo'),
	category: z.string().min(1, 'Select a category')
})

export default function App(){
	const dispatch = useDispatch()
	const counts = useSelector(selectCounts)
	const grouped = useSelector(selectGroupedByCategory)

	const [tab, setTab] = React.useState('all')
	const [q, setQ] = React.useState('')

	const { register, handleSubmit, reset, formState: { errors } } = useForm({
		resolver: zodResolver(schema),
		defaultValues: { text: '', category: '' }
	})

	function onSubmit(data){
		dispatch(addTodo({ text: data.text.trim(), category: data.category }))
		reset()
	}

	function filterTodos(list){
		let filtered = list
		if (tab === 'completed') filtered = filtered.filter(t => t.completed)
		if (tab === 'pending') filtered = filtered.filter(t => !t.completed)
		if (q.trim()) {
			const s = q.trim().toLowerCase()
			filtered = filtered.filter(t => t.text.toLowerCase().includes(s))
		}
		return filtered
	}

	return (
		<Container maxWidth="md">
			<Box sx={{ py: 4 }}>
				<Typography variant="h4" gutterBottom>Todo List</Typography>
				<Paper sx={{ p: 2, mb: 3 }}>
					<form onSubmit={handleSubmit(onSubmit)}>
						<Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
							<TextField
								label="What to do"
								fullWidth
								error={!!errors.text}
								helperText={errors.text?.message}
								{...register('text')}
							/>
							<TextField
								label="Category"
								select
								fullWidth
								error={!!errors.category}
								helperText={errors.category?.message}
								{...register('category')}
							>
								{categories.map(c => (
									<MenuItem key={c} value={c}>{c}</MenuItem>
								))}
							</TextField>
							<Button type="submit" variant="contained">Add</Button>
						</Stack>
					</form>
				</Paper>

				<Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems="center" sx={{ mb: 2 }}>
					<Tabs value={tab} onChange={(_, v) => setTab(v)} aria-label="filters">
						<Tab label={`All (${counts.total})`} value="all" />
						<Tab label={`Completed (${counts.completed})`} value="completed" />
						<Tab label={`Pending (${counts.pending})`} value="pending" />
					</Tabs>
					<TextField
						placeholder="Search..."
						value={q}
						onChange={e => setQ(e.target.value)}
						fullWidth
					/>
				</Stack>

				{/* Pending by category */}
				<Typography variant="h6" sx={{ mt: 2 }}>Pending</Typography>
				<Divider sx={{ mb: 2 }} />
				{Object.entries(grouped).map(([cat, items]) => {
					const list = filterTodos(items.filter(t => !t.completed))
					if (!list.length) return null
					return (
						<Box key={`pending-${cat}`} sx={{ mb: 3 }}>
							<Typography variant="subtitle1" sx={{ mb: 1 }}>{cat}</Typography>
							<List dense>
								{list.map(t => (
									<ListItem key={t.id}
										secondaryAction={
											<IconButton edge="end" aria-label="delete" onClick={() => dispatch(deleteTodo(t.id))}>
												<DeleteIcon />
											</IconButton>
										}
									>
										<Checkbox edge="start" checked={t.completed} onChange={() => dispatch(toggleTodo(t.id))} />
										<ListItemText primary={t.text} secondary={t.category} />
									</ListItem>
								))}
							</List>
						</Box>
					)
				})}

				{/* Completed by category */}
				<Typography variant="h6" sx={{ mt: 4 }}>Completed</Typography>
				<Divider sx={{ mb: 2 }} />
				{Object.entries(grouped).map(([cat, items]) => {
					const list = filterTodos(items.filter(t => t.completed))
					if (!list.length) return null
					return (
						<Box key={`completed-${cat}`} sx={{ mb: 3 }}>
							<Typography variant="subtitle1" sx={{ mb: 1 }}>{cat}</Typography>
							<List dense>
								{list.map(t => (
									<ListItem key={t.id}
										secondaryAction={
											<IconButton edge="end" aria-label="delete" onClick={() => dispatch(deleteTodo(t.id))}>
												<DeleteIcon />
											</IconButton>
										}
									>
										<Checkbox edge="start" checked={t.completed} onChange={() => dispatch(toggleTodo(t.id))} />
										<ListItemText primary={t.text} secondary={t.category} />
									</ListItem>
								))}
							</List>
						</Box>
					)
				})}
			</Box>
		</Container>
	)
}
