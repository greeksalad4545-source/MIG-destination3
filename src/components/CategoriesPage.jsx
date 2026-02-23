import React from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import { CONST_CATEGORIES } from '../data/CategoriesData';
import styles from '../styles/CategoryTile.module.css';

class Categories extends React.Component {
  render() {
    return <_CategoriesState />;
  }
}

class _CategoriesState extends React.Component {
  render() {
    return (
      <>
        <AppBar elevation={0}>
          <Toolbar>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1, textAlign: 'center' }}>
              Categories
            </Typography>
          </Toolbar>
        </AppBar>
        <Box sx={{ p: '5px' }}>
          <Grid container spacing={2}>
            {CONST_CATEGORIES.map((cat, index) => (
              <Grid item xs={6} key={index}>
                <div className={styles.tileContainer}>
                  <div className={styles.tileClip}>
                    <div
                      className={styles.squareBox}
                      style={{
                        '--color1': cat.color1,
                        '--color2': cat.color2,
                        width: '100vh',
                        height: '100vh',
                      }}
                    >
                      <div
                        className={styles.tileImage}
                        style={{ backgroundImage: `url(${cat.assetPath})` }}
                      />
                      <div className={styles.gradientOverlay} />
                      <div className={styles.textWrapper}>
                        <span className={styles.categoryText}>{cat.name}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Grid>
            ))}
          </Grid>
        </Box>
      </>
    );
  }
}

export default Categories;