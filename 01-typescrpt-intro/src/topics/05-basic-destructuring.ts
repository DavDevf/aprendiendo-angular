interface AudioPlayer {
    audioVolume: number;
    songduration: number;
    song: String;
    details: Details;
}

interface Details {
    author: string;
    year: number;
}

const audioPlayer: AudioPlayer = {
    audioVolume: 90,
    songduration: 36,
    song: "Mess",
    details: {
        author: 'Ed Sheran',
        year: 2015
    }
}

const song = 'song';

/*const {
    song: anohterSong, 
    songduration ,
    details: {author}
} = audioPlayer; */

const {
    song: anohterSong, 
    songduration ,
    details
} = audioPlayer;

const { author } = details;



// console.log('song: ', anohterSong);
// console.log('Duration: ', songduration  );
// console.log('Author: ', author);

const dbz: string[] = ['Goku','Vegeta','Trunk' ];

const [, , ,gohan = 'Not Found'] = dbz;

console.log('Personaje 4: ', gohan);






export {};