import Button from '../ui/Button';

export default function ContentActions({ onEdit, onDelete }) {
  return (
    <div className='mt-3 flex gap-2'>
      <Button variant='ghost' onClick={onEdit}>Modifier</Button>
      <Button variant='secondary' onClick={onDelete}>Supprimer</Button>
    </div>
  );
}
