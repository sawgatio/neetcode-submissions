class Solution {
public:
    bool checkInclusion(string s1, string s2) {
        int n = s1.length();
        int m = s2.length();

        if(n > m) return false;
        vector<int>freq_1(26,0);
        vector<int>freq_2(26,0);

        for(char &ch:s1){
            freq_1[ch - 'a']++;
        }

        int i=0, j=0;
        while(j<m){
            freq_2[s2[j] - 'a']++;

            if(j-i+1 > n){
                freq_2[s2[i] - 'a']--;
                i++;
            }
            if(freq_1 == freq_2) return true;
        j++;
        }
    return false;
    }
};
