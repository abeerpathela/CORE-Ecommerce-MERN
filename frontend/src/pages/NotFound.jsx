import EmptyState from '../components/ui/EmptyState';

export default function NotFound() {
  return <EmptyState icon="404" title="This room doesn't exist." copy="The link may have moved, but the collection is right where you left it." action="Return home" to="/" />;
}
