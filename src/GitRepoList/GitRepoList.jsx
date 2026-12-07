import React from 'react';
import Typography from '@material-ui/core/Typography';
import List from '@material-ui/core/List';
import ListItem from '@material-ui/core/ListItem';
import ListItemIcon from '@material-ui/core/ListItemIcon';
import ListItemText from '@material-ui/core/ListItemText';
import Card from '@material-ui/core/Card';
import CardContent from '@material-ui/core/CardContent';
import LinearProgress from '@material-ui/core/LinearProgress';

import GitHubIcon from '@material-ui/icons/GitHub';

class GitRepoList extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            error: null,
            isLoaded: false,
            items: []
        };
    }

    componentDidMount() {
        fetch("https://api.github.com/users/beardydevadventures/repos?sort=updated")
            .then(res => {
                if (!res.ok) throw new Error("GitHub request failed");
                return res.json();
            })
            .then(result => {
                if (!Array.isArray(result)) throw new Error("Unexpected repository list");
                return result;
            })
            .then(
                (result) => {
                    this.setState({
                        isLoaded: true,
                        items: result
                    });
                },
                (error) => {
                    this.setState({
                        isLoaded: true,
                        error
                    });
                }
            )
    }

    render() {
        const { error, isLoaded, items } = this.state;
        if (error) {
            return <Typography role="status">Public repositories are temporarily unavailable.</Typography>;
        } else if (!isLoaded) {
            return <LinearProgress />;
        } else {
            return (
                <Card>
                    <CardContent>
                        <Typography variant="h4" gutterBottom>
                            Public Git Repos
                        </Typography>
                        <List component="nav">
                            {items.map(function (item) {
                                return (
                                    <React.Fragment key={item.id}>
                                        <ListItem button component="a" href={item.html_url}>
                                            <ListItemIcon>
                                                <GitHubIcon />
                                            </ListItemIcon>
                                            <ListItemText primary={item.name} secondary={item.description} />
                                        </ListItem>
                                    </React.Fragment>
                                );
                            })}
                        </List>
                    </CardContent>
                </Card>
            );
        }
    }
}

export default GitRepoList;
