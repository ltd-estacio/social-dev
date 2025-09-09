import { Switch, Route} from 'react-router-dom';
import { SignIn } from '../pages/SignIn';
import { LandingPage } from '../pages/LandingPage';

export const Auth = () => {
    return (
        <Switch>
            <Route path="/auth" component={SignIn} />
            <Route path="/" component={LandingPage} exact/>
            <Route path='/*' component={LandingPage} />
        </Switch>
    )
}